import { Request, Response } from 'express';
import axios from 'axios';
import fs from 'fs';
import path from 'path';

export const getRandomCat = async (req: Request, res: Response) => {
  try {
    // Read cat IDs from file
    const catIdsPath = path.join(__dirname, '../../static/txt/cats_id.txt');
    const catIds = fs.readFileSync(catIdsPath, 'utf8').split('\n').filter(id => id.trim());
    
    const randomId = catIds[Math.floor(Math.random() * catIds.length)].trim();
    
    const response = await axios.get(
      `https://api.thecatapi.com/v1/images/search?breed_id=${randomId}`,
      {
        headers: {
          'x-api-key': process.env.CAT_API_KEY || '7737b5f1-f53b-4225-b781-d0b80604ebab'
        }
      }
    );

    res.json(response.data[0]);

  } catch (error) {
    console.error('Get random cat error:', error);
    res.status(500).json({ error: 'Failed to fetch random cat' });
  }
};

export const getRandomDog = async (req: Request, res: Response) => {
  try {
    // Read dog IDs from file
    const dogIdsPath = path.join(__dirname, '../../static/txt/dogs_id.txt');
    const dogIds = fs.readFileSync(dogIdsPath, 'utf8').split('\n').filter(id => id.trim());
    
    const randomId = dogIds[Math.floor(Math.random() * dogIds.length)].trim();
    
    const response = await axios.get(
      `https://api.thedogapi.com/v1/images/search?breed_id=${randomId}`,
      {
        headers: {
          'x-api-key': process.env.DOG_API_KEY || '3a2b00e5-a4b0-4618-8181-43a3192048fd'
        }
      }
    );

    res.json(response.data[0]);

  } catch (error) {
    console.error('Get random dog error:', error);
    res.status(500).json({ error: 'Failed to fetch random dog' });
  }
};

export const getCatBreeds = async (req: Request, res: Response) => {
  try {
    const catsPath = path.join(__dirname, '../../static/txt/cats.txt');
    const breeds = fs.readFileSync(catsPath, 'utf8').split('\n').filter(breed => breed.trim());
    
    res.json({ breeds });

  } catch (error) {
    console.error('Get cat breeds error:', error);
    res.status(500).json({ error: 'Failed to fetch cat breeds' });
  }
};

export const getDogBreeds = async (req: Request, res: Response) => {
  try {
    const dogsPath = path.join(__dirname, '../../static/txt/dogs.txt');
    const breeds = fs.readFileSync(dogsPath, 'utf8').split('\n').filter(breed => breed.trim());
    
    res.json({ breeds });

  } catch (error) {
    console.error('Get dog breeds error:', error);
    res.status(500).json({ error: 'Failed to fetch dog breeds' });
  }
};

export const getCatDetails = async (req: Request, res: Response) => {
  try {
    const { breed } = req.params;
    
    const catsPath = path.join(__dirname, '../../static/txt/cats.txt');
    const catIdsPath = path.join(__dirname, '../../static/txt/cats_id.txt');
    
    const breeds = fs.readFileSync(catsPath, 'utf8').split('\n').filter(b => b.trim());
    const catIds = fs.readFileSync(catIdsPath, 'utf8').split('\n').filter(id => id.trim());
    
    const breedIndex = breeds.findIndex(b => b.trim() === breed);
    
    if (breedIndex === -1) {
      return res.status(404).json({ error: 'Breed not found' });
    }
    
    const catId = catIds[breedIndex]?.trim();
    
    if (!catId) {
      return res.status(404).json({ error: 'Breed ID not found' });
    }
    
    const response = await axios.get(
      `https://api.thecatapi.com/v1/images/search?breed_id=${catId}`,
      {
        headers: {
          'x-api-key': process.env.CAT_API_KEY || '7737b5f1-f53b-4225-b781-d0b80604ebab'
        }
      }
    );

    res.json(response.data[0]);

  } catch (error) {
    console.error('Get cat details error:', error);
    res.status(500).json({ error: 'Failed to fetch cat details' });
  }
};

export const getDogDetails = async (req: Request, res: Response) => {
  try {
    const { breed } = req.params;
    
    const dogsPath = path.join(__dirname, '../../static/txt/dogs.txt');
    const dogIdsPath = path.join(__dirname, '../../static/txt/dogs_id.txt');
    
    const breeds = fs.readFileSync(dogsPath, 'utf8').split('\n').filter(b => b.trim());
    const dogIds = fs.readFileSync(dogIdsPath, 'utf8').split('\n').filter(id => id.trim());
    
    const breedIndex = breeds.findIndex(b => b.trim() === breed);
    
    if (breedIndex === -1) {
      return res.status(404).json({ error: 'Breed not found' });
    }
    
    const dogId = dogIds[breedIndex]?.trim();
    
    if (!dogId) {
      return res.status(404).json({ error: 'Breed ID not found' });
    }
    
    const response = await axios.get(
      `https://api.thedogapi.com/v1/images/search?breed_id=${dogId}`,
      {
        headers: {
          'x-api-key': process.env.DOG_API_KEY || '3a2b00e5-a4b0-4618-8181-43a3192048fd'
        }
      }
    );

    res.json(response.data[0]);

  } catch (error) {
    console.error('Get dog details error:', error);
    res.status(500).json({ error: 'Failed to fetch dog details' });
  }
};