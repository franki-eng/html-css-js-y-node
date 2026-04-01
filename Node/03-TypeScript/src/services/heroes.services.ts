import { heroes } from '../data/heros';

export const finHeroById = ( id:number ) => {
    return heroes.find( (hero) => hero.id === id);
}