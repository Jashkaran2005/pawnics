import { Router } from 'express';
import {
  getPets,
  getPetById,
  createPet,
  updatePet,
  deletePet,
  getUserPets,
  getLatestPets
} from '../controllers/petsController';
import { authenticateToken, optionalAuth } from '../middleware/auth';

const router = Router();

router.get('/', optionalAuth, getPets);
router.get('/latest', getLatestPets);
router.get('/my-pets', authenticateToken, getUserPets);
router.get('/:id', optionalAuth, getPetById);
router.post('/', authenticateToken, createPet);
router.put('/:id', authenticateToken, updatePet);
router.delete('/:id', authenticateToken, deletePet);

export default router;