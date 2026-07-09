import Character from './Character';

export default class Zombie extends Character {
  constructor(name) {
    super(name, 'Зомби');
    this.attack = 40;
    this.defence = 10;
  }
}

