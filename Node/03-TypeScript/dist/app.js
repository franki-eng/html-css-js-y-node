"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const heroes_services_1 = require("./services/heroes.services");
const hero = (0, heroes_services_1.finHeroById)(9);
console.log(hero?.name ?? 'No hero not found');
