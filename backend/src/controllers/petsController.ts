import { Request, Response } from 'express';
import { Pet, Photo, PetFormData } from '../types';
import DatabaseManager from '../models/database';
import fs from 'fs';
import path from 'path';

export const getPets = async (req: Request, res: Response) => {
  try {
    const db = DatabaseManager.getInstance();
    const { animal, breed, age, gender } = req.query;

    let query = `
      SELECT p.id, p.owner, p.name, p.age, p.gender, p.animal, p.breed, p.entry_date, p.description, ph.filename 
      FROM pets p
      LEFT JOIN (SELECT pet_id, filename FROM photos GROUP BY pet_id) ph
      ON ph.pet_id = p.id
    `;

    const params: any[] = [];
    const conditions: string[] = [];

    // Add animal filter
    if (animal && animal !== 'all') {
      const animalName = typeof animal === 'string' ? animal.charAt(0).toUpperCase() + animal.slice(1, -1) : '';
      conditions.push('p.animal = ?');
      params.push(animalName);
    }

    // Add breed filters
    if (breed) {
      const breeds = Array.isArray(breed) ? breed : [breed];
      if (breeds.length > 0) {
        const breedPlaceholders = breeds.map(() => '?').join(',');
        conditions.push(`p.breed IN (${breedPlaceholders})`);
        params.push(...breeds);
      }
    }

    // Add age filters
    if (age) {
      const ages = Array.isArray(age) ? age : [age];
      if (ages.length > 0) {
        const agePlaceholders = ages.map(() => '?').join(',');
        conditions.push(`p.age IN (${agePlaceholders})`);
        params.push(...ages);
      }
    }

    // Add gender filters
    if (gender) {
      const genders = Array.isArray(gender) ? gender : [gender];
      if (genders.length > 0) {
        const genderPlaceholders = genders.map(() => '?').join(',');
        conditions.push(`p.gender IN (${genderPlaceholders})`);
        params.push(...genders);
      }
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY entry_date DESC';

    const pets = await db.query<Pet>(query, params);

    // Get filter options
    let breedQuery = 'SELECT DISTINCT breed FROM pets';
    let ageQuery = 'SELECT DISTINCT age FROM pets';
    let genderQuery = 'SELECT DISTINCT gender FROM pets';
    
    const breedParams: any[] = [];
    const ageParams: any[] = [];
    const genderParams: any[] = [];

    if (animal && animal !== 'all') {
      const animalName = typeof animal === 'string' ? animal.charAt(0).toUpperCase() + animal.slice(1, -1) : '';
      breedQuery += ' WHERE animal = ?';
      ageQuery += ' WHERE animal = ?';
      genderQuery += ' WHERE animal = ?';
      breedParams.push(animalName);
      ageParams.push(animalName);
      genderParams.push(animalName);
    }

    const [breeds, ages, genders] = await Promise.all([
      db.query<{ breed: string }>(breedQuery, breedParams),
      db.query<{ age: string }>(ageQuery, ageParams),
      db.query<{ gender: string }>(genderQuery, genderParams)
    ]);

    res.json({
      pets,
      filters: {
        breeds: breeds.map(b => b.breed),
        ages: ages.map(a => a.age),
        genders: genders.map(g => g.gender)
      }
    });

  } catch (error) {
    console.error('Get pets error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getPetById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const db = DatabaseManager.getInstance();

    const pet = await db.get<Pet>(
      'SELECT id, owner, name, age, gender, animal, breed, entry_date, description FROM pets WHERE id = ?',
      [id]
    );

    if (!pet) {
      return res.status(404).json({ error: 'Pet not found' });
    }

    const owner = await db.get(
      'SELECT * FROM users WHERE id = ?',
      [pet.owner]
    );

    const photos = await db.query<Photo>(
      'SELECT * FROM photos WHERE pet_id = ?',
      [id]
    );

    res.json({
      pet,
      owner,
      photos
    });

  } catch (error) {
    console.error('Get pet by id error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createPet = async (req: Request, res: Response) => {
  try {
    const user = req.user!;
    const {
      name,
      age,
      gender,
      animal,
      breed,
      description
    }: Omit<PetFormData, 'owner'> = req.body;

    if (!name || !age || !gender || !animal || !breed) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    const db = DatabaseManager.getInstance();
    const entryDate = new Date().toISOString();

    const result = await db.run(
      'INSERT INTO pets (owner, name, age, gender, animal, breed, entry_date, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [user.id, name, age, gender, animal, breed, entryDate, description]
    );

    const petId = result.lastID;

    // Create upload directory for pet photos
    const uploadPath = path.join(process.env.UPLOAD_PATH || './uploads', petId.toString());
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }

    res.status(201).json({
      message: 'Pet created successfully',
      petId
    });

  } catch (error) {
    console.error('Create pet error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updatePet = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = req.user!;
    const {
      name,
      age,
      gender,
      animal,
      breed,
      description
    }: Omit<PetFormData, 'owner'> = req.body;

    const db = DatabaseManager.getInstance();

    // Check if pet exists and belongs to user
    const pet = await db.get<Pet>('SELECT * FROM pets WHERE id = ?', [id]);
    
    if (!pet) {
      return res.status(404).json({ error: 'Pet not found' });
    }

    if (pet.owner !== user.id) {
      return res.status(403).json({ error: 'Not authorized to edit this pet' });
    }

    await db.run(
      'UPDATE pets SET name = ?, age = ?, gender = ?, animal = ?, breed = ?, description = ? WHERE id = ?',
      [name, age, gender, animal, breed, description, id]
    );

    res.json({ message: 'Pet updated successfully' });

  } catch (error) {
    console.error('Update pet error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deletePet = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = req.user!;
    const db = DatabaseManager.getInstance();

    // Check if pet exists and belongs to user
    const pet = await db.get<Pet>('SELECT * FROM pets WHERE id = ?', [id]);
    
    if (!pet) {
      return res.status(404).json({ error: 'Pet not found' });
    }

    if (pet.owner !== user.id) {
      return res.status(403).json({ error: 'Not authorized to delete this pet' });
    }

    // Delete pet and related photos from database
    await db.run('DELETE FROM pets WHERE id = ?', [id]);
    await db.run('DELETE FROM photos WHERE pet_id = ?', [id]);

    // Delete photo directory
    const uploadPath = path.join(process.env.UPLOAD_PATH || './uploads', id);
    if (fs.existsSync(uploadPath)) {
      fs.rmSync(uploadPath, { recursive: true, force: true });
    }

    res.json({ message: 'Pet deleted successfully' });

  } catch (error) {
    console.error('Delete pet error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getUserPets = async (req: Request, res: Response) => {
  try {
    const user = req.user!;
    const db = DatabaseManager.getInstance();

    const pets = await db.query<Pet>(
      'SELECT * FROM pets WHERE owner = ? ORDER BY entry_date DESC',
      [user.id]
    );

    res.json({ pets });

  } catch (error) {
    console.error('Get user pets error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getLatestPets = async (req: Request, res: Response) => {
  try {
    const db = DatabaseManager.getInstance();

    const pets = await db.query<Pet>(`
      SELECT p.*, ph.filename FROM pets p
      LEFT JOIN (SELECT pet_id, filename FROM photos GROUP BY pet_id) ph
      ON ph.pet_id = p.id
      ORDER BY entry_date DESC
      LIMIT 4
    `);

    res.json({ pets });

  } catch (error) {
    console.error('Get latest pets error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};