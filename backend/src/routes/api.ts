import { Router } from 'express';
import {
  getRandomCat,
  getRandomDog,
  getCatBreeds,
  getDogBreeds,
  getCatDetails,
  getDogDetails
} from '../controllers/apiController';

const router = Router();

router.get('/cats/random', getRandomCat);
router.get('/dogs/random', getRandomDog);
router.get('/cats/breeds', getCatBreeds);
router.get('/dogs/breeds', getDogBreeds);
router.get('/cats/details/:breed', getCatDetails);
router.get('/dogs/details/:breed', getDogDetails);

export default router;