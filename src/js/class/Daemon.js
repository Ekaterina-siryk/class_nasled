import Character from './Character';

export default class Daemon extends Character {
  constructor(name) {
    super(name, 'Демон');
    this.attack = 10;
    this.defence = 40;
  }
}
