"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDogDetails = exports.getCatDetails = exports.getDogBreeds = exports.getCatBreeds = exports.getRandomDog = exports.getRandomCat = void 0;
const axios_1 = __importDefault(require("axios"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const getRandomCat = async (req, res) => {
    try {
        const catIdsPath = path_1.default.join(__dirname, '../../static/txt/cats_id.txt');
        const catIds = fs_1.default.readFileSync(catIdsPath, 'utf8').split('\n').filter(id => id.trim());
        const randomId = catIds[Math.floor(Math.random() * catIds.length)].trim();
        const response = await axios_1.default.get(`https://api.thecatapi.com/v1/images/search?breed_id=${randomId}`, {
            headers: {
                'x-api-key': process.env.CAT_API_KEY || '7737b5f1-f53b-4225-b781-d0b80604ebab'
            }
        });
        res.json(response.data[0]);
    }
    catch (error) {
        console.error('Get random cat error:', error);
        res.status(500).json({ error: 'Failed to fetch random cat' });
    }
};
exports.getRandomCat = getRandomCat;
const getRandomDog = async (req, res) => {
    try {
        const dogIdsPath = path_1.default.join(__dirname, '../../static/txt/dogs_id.txt');
        const dogIds = fs_1.default.readFileSync(dogIdsPath, 'utf8').split('\n').filter(id => id.trim());
        const randomId = dogIds[Math.floor(Math.random() * dogIds.length)].trim();
        const response = await axios_1.default.get(`https://api.thedogapi.com/v1/images/search?breed_id=${randomId}`, {
            headers: {
                'x-api-key': process.env.DOG_API_KEY || '3a2b00e5-a4b0-4618-8181-43a3192048fd'
            }
        });
        res.json(response.data[0]);
    }
    catch (error) {
        console.error('Get random dog error:', error);
        res.status(500).json({ error: 'Failed to fetch random dog' });
    }
};
exports.getRandomDog = getRandomDog;
const getCatBreeds = async (req, res) => {
    try {
        const catsPath = path_1.default.join(__dirname, '../../static/txt/cats.txt');
        const breeds = fs_1.default.readFileSync(catsPath, 'utf8').split('\n').filter(breed => breed.trim());
        res.json({ breeds });
    }
    catch (error) {
        console.error('Get cat breeds error:', error);
        res.status(500).json({ error: 'Failed to fetch cat breeds' });
    }
};
exports.getCatBreeds = getCatBreeds;
const getDogBreeds = async (req, res) => {
    try {
        const dogsPath = path_1.default.join(__dirname, '../../static/txt/dogs.txt');
        const breeds = fs_1.default.readFileSync(dogsPath, 'utf8').split('\n').filter(breed => breed.trim());
        res.json({ breeds });
    }
    catch (error) {
        console.error('Get dog breeds error:', error);
        res.status(500).json({ error: 'Failed to fetch dog breeds' });
    }
};
exports.getDogBreeds = getDogBreeds;
const getCatDetails = async (req, res) => {
    try {
        const { breed } = req.params;
        const catsPath = path_1.default.join(__dirname, '../../static/txt/cats.txt');
        const catIdsPath = path_1.default.join(__dirname, '../../static/txt/cats_id.txt');
        const breeds = fs_1.default.readFileSync(catsPath, 'utf8').split('\n').filter(b => b.trim());
        const catIds = fs_1.default.readFileSync(catIdsPath, 'utf8').split('\n').filter(id => id.trim());
        const breedIndex = breeds.findIndex(b => b.trim() === breed);
        if (breedIndex === -1) {
            return res.status(404).json({ error: 'Breed not found' });
        }
        const catId = catIds[breedIndex]?.trim();
        if (!catId) {
            return res.status(404).json({ error: 'Breed ID not found' });
        }
        const response = await axios_1.default.get(`https://api.thecatapi.com/v1/images/search?breed_id=${catId}`, {
            headers: {
                'x-api-key': process.env.CAT_API_KEY || '7737b5f1-f53b-4225-b781-d0b80604ebab'
            }
        });
        res.json(response.data[0]);
    }
    catch (error) {
        console.error('Get cat details error:', error);
        res.status(500).json({ error: 'Failed to fetch cat details' });
    }
};
exports.getCatDetails = getCatDetails;
const getDogDetails = async (req, res) => {
    try {
        const { breed } = req.params;
        const dogsPath = path_1.default.join(__dirname, '../../static/txt/dogs.txt');
        const dogIdsPath = path_1.default.join(__dirname, '../../static/txt/dogs_id.txt');
        const breeds = fs_1.default.readFileSync(dogsPath, 'utf8').split('\n').filter(b => b.trim());
        const dogIds = fs_1.default.readFileSync(dogIdsPath, 'utf8').split('\n').filter(id => id.trim());
        const breedIndex = breeds.findIndex(b => b.trim() === breed);
        if (breedIndex === -1) {
            return res.status(404).json({ error: 'Breed not found' });
        }
        const dogId = dogIds[breedIndex]?.trim();
        if (!dogId) {
            return res.status(404).json({ error: 'Breed ID not found' });
        }
        const response = await axios_1.default.get(`https://api.thedogapi.com/v1/images/search?breed_id=${dogId}`, {
            headers: {
                'x-api-key': process.env.DOG_API_KEY || '3a2b00e5-a4b0-4618-8181-43a3192048fd'
            }
        });
        res.json(response.data[0]);
    }
    catch (error) {
        console.error('Get dog details error:', error);
        res.status(500).json({ error: 'Failed to fetch dog details' });
    }
};
exports.getDogDetails = getDogDetails;
//# sourceMappingURL=apiController.js.map