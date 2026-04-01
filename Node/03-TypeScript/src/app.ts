import { finHeroById } from "./services/heroes.services";

const hero = finHeroById(9);

console.log(hero?.name ?? 'No hero not found');