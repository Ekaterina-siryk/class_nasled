import Character from './Character';

export default class Bowerman extends Character {
  constructor(name) {
    super(name, 'Лучник');
    this.attack = 25;
    this.defence = 25;
  }
}
