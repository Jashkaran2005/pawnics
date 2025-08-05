"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const petsController_1 = require("../controllers/petsController");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
router.get('/', auth_1.optionalAuth, petsController_1.getPets);
router.get('/latest', petsController_1.getLatestPets);
router.get('/my-pets', auth_1.authenticateToken, petsController_1.getUserPets);
router.get('/:id', auth_1.optionalAuth, petsController_1.getPetById);
router.post('/', auth_1.authenticateToken, petsController_1.createPet);
router.put('/:id', auth_1.authenticateToken, petsController_1.updatePet);
router.delete('/:id', auth_1.authenticateToken, petsController_1.deletePet);
exports.default = router;
//# sourceMappingURL=pets.js.map