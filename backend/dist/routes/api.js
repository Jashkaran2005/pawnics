"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const apiController_1 = require("../controllers/apiController");
const router = (0, express_1.Router)();
router.get('/cats/random', apiController_1.getRandomCat);
router.get('/dogs/random', apiController_1.getRandomDog);
router.get('/cats/breeds', apiController_1.getCatBreeds);
router.get('/dogs/breeds', apiController_1.getDogBreeds);
router.get('/cats/details/:breed', apiController_1.getCatDetails);
router.get('/dogs/details/:breed', apiController_1.getDogDetails);
exports.default = router;
//# sourceMappingURL=api.js.map