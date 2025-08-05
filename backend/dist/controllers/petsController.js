"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLatestPets = exports.getUserPets = exports.deletePet = exports.updatePet = exports.createPet = exports.getPetById = exports.getPets = void 0;
const database_1 = __importDefault(require("../models/database"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const getPets = async (req, res) => {
    try {
        const db = database_1.default.getInstance();
        const { animal, breed, age, gender } = req.query;
        let query = `
      SELECT p.id, p.owner, p.name, p.age, p.gender, p.animal, p.breed, p.entry_date, p.description, ph.filename 
      FROM pets p
      LEFT JOIN (SELECT pet_id, filename FROM photos GROUP BY pet_id) ph
      ON ph.pet_id = p.id
    `;
        const params = [];
        const conditions = [];
        if (animal && animal !== 'all') {
            const animalName = typeof animal === 'string' ? animal.charAt(0).toUpperCase() + animal.slice(1, -1) : '';
            conditions.push('p.animal = ?');
            params.push(animalName);
        }
        if (breed) {
            const breeds = Array.isArray(breed) ? breed : [breed];
            if (breeds.length > 0) {
                const breedPlaceholders = breeds.map(() => '?').join(',');
                conditions.push(`p.breed IN (${breedPlaceholders})`);
                params.push(...breeds);
            }
        }
        if (age) {
            const ages = Array.isArray(age) ? age : [age];
            if (ages.length > 0) {
                const agePlaceholders = ages.map(() => '?').join(',');
                conditions.push(`p.age IN (${agePlaceholders})`);
                params.push(...ages);
            }
        }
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
        const pets = await db.query(query, params);
        let breedQuery = 'SELECT DISTINCT breed FROM pets';
        let ageQuery = 'SELECT DISTINCT age FROM pets';
        let genderQuery = 'SELECT DISTINCT gender FROM pets';
        const breedParams = [];
        const ageParams = [];
        const genderParams = [];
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
            db.query(breedQuery, breedParams),
            db.query(ageQuery, ageParams),
            db.query(genderQuery, genderParams)
        ]);
        res.json({
            pets,
            filters: {
                breeds: breeds.map(b => b.breed),
                ages: ages.map(a => a.age),
                genders: genders.map(g => g.gender)
            }
        });
    }
    catch (error) {
        console.error('Get pets error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getPets = getPets;
const getPetById = async (req, res) => {
    try {
        const { id } = req.params;
        const db = database_1.default.getInstance();
        const pet = await db.get('SELECT id, owner, name, age, gender, animal, breed, entry_date, description FROM pets WHERE id = ?', [id]);
        if (!pet) {
            return res.status(404).json({ error: 'Pet not found' });
        }
        const owner = await db.get('SELECT * FROM users WHERE id = ?', [pet.owner]);
        const photos = await db.query('SELECT * FROM photos WHERE pet_id = ?', [id]);
        res.json({
            pet,
            owner,
            photos
        });
    }
    catch (error) {
        console.error('Get pet by id error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getPetById = getPetById;
const createPet = async (req, res) => {
    try {
        const user = req.user;
        const { name, age, gender, animal, breed, description } = req.body;
        if (!name || !age || !gender || !animal || !breed) {
            return res.status(400).json({ error: 'All required fields must be provided' });
        }
        const db = database_1.default.getInstance();
        const entryDate = new Date().toISOString();
        const result = await db.run('INSERT INTO pets (owner, name, age, gender, animal, breed, entry_date, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [user.id, name, age, gender, animal, breed, entryDate, description]);
        const petId = result.lastID;
        const uploadPath = path_1.default.join(process.env.UPLOAD_PATH || './uploads', petId.toString());
        if (!fs_1.default.existsSync(uploadPath)) {
            fs_1.default.mkdirSync(uploadPath, { recursive: true });
        }
        res.status(201).json({
            message: 'Pet created successfully',
            petId
        });
    }
    catch (error) {
        console.error('Create pet error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.createPet = createPet;
const updatePet = async (req, res) => {
    try {
        const { id } = req.params;
        const user = req.user;
        const { name, age, gender, animal, breed, description } = req.body;
        const db = database_1.default.getInstance();
        const pet = await db.get('SELECT * FROM pets WHERE id = ?', [id]);
        if (!pet) {
            return res.status(404).json({ error: 'Pet not found' });
        }
        if (pet.owner !== user.id) {
            return res.status(403).json({ error: 'Not authorized to edit this pet' });
        }
        await db.run('UPDATE pets SET name = ?, age = ?, gender = ?, animal = ?, breed = ?, description = ? WHERE id = ?', [name, age, gender, animal, breed, description, id]);
        res.json({ message: 'Pet updated successfully' });
    }
    catch (error) {
        console.error('Update pet error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.updatePet = updatePet;
const deletePet = async (req, res) => {
    try {
        const { id } = req.params;
        const user = req.user;
        const db = database_1.default.getInstance();
        const pet = await db.get('SELECT * FROM pets WHERE id = ?', [id]);
        if (!pet) {
            return res.status(404).json({ error: 'Pet not found' });
        }
        if (pet.owner !== user.id) {
            return res.status(403).json({ error: 'Not authorized to delete this pet' });
        }
        await db.run('DELETE FROM pets WHERE id = ?', [id]);
        await db.run('DELETE FROM photos WHERE pet_id = ?', [id]);
        const uploadPath = path_1.default.join(process.env.UPLOAD_PATH || './uploads', id);
        if (fs_1.default.existsSync(uploadPath)) {
            fs_1.default.rmSync(uploadPath, { recursive: true, force: true });
        }
        res.json({ message: 'Pet deleted successfully' });
    }
    catch (error) {
        console.error('Delete pet error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.deletePet = deletePet;
const getUserPets = async (req, res) => {
    try {
        const user = req.user;
        const db = database_1.default.getInstance();
        const pets = await db.query('SELECT * FROM pets WHERE owner = ? ORDER BY entry_date DESC', [user.id]);
        res.json({ pets });
    }
    catch (error) {
        console.error('Get user pets error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getUserPets = getUserPets;
const getLatestPets = async (req, res) => {
    try {
        const db = database_1.default.getInstance();
        const pets = await db.query(`
      SELECT p.*, ph.filename FROM pets p
      LEFT JOIN (SELECT pet_id, filename FROM photos GROUP BY pet_id) ph
      ON ph.pet_id = p.id
      ORDER BY entry_date DESC
      LIMIT 4
    `);
        res.json({ pets });
    }
    catch (error) {
        console.error('Get latest pets error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};
exports.getLatestPets = getLatestPets;
//# sourceMappingURL=petsController.js.map