import battles from './battles.json';
import soldiers from './soldiers.json';
import characters from './characters.json';
import equipment from './equipment.json';
import weapons from './weapons.json';
import vehicles from './vehicles.json';
import documents from './documents.json';
import letters from './letters.json';
import photographs from './photographs.json';
import newspapers from './newspapers.json';
import books from './books.json';
import sources from './sources.json';

export const data = {
  battles,
  soldiers,
  characters,
  equipment,
  weapons,
  vehicles,
  documents,
  letters,
  photographs,
  newspapers,
  books,
  sources,
};

export type DataType = keyof typeof data;