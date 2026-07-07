import { Character, Bowerman, Swordsman, Magician, Daemon, Undead, Zombie } from '../src/character';

describe('Character creation tests', () => {
  test('Should create a correct Bowerman character', () => {
    const hero = new Bowerman('Legolas');
    expect(hero).toEqual({
      name: 'Legolas',
      type: 'Bowerman',
      health: 100,
      level: 1,
      attack: 25,
      defence: 25,
    });
  });

  test('Should throw error if name is too short', () => {
    expect(() => new Bowerman('A')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('Should throw error if name is too long', () => {
    expect(() => new Bowerman('VeryLongNameHere')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('Should throw error if name is not a string', () => {
    expect(() => new Bowerman(123)).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('Should throw error if type is incorrect', () => {
    expect(() => new Character('Hero', 'Orc')).toThrow('Некорректный тип персонажа');
  });

  test('Should correctly create all sub-classes', () => {
    expect(new Swordsman('Aragorn').attack).toBe(40);
    expect(new Magician('Gandalf').defence).toBe(40);
    expect(new Daemon('Azazel').attack).toBe(10);
    expect(new Undead('Lich').defence).toBe(25);
    expect(new Zombie('Shaun').attack).toBe(40);
  });
});

describe('Character methods tests', () => {
  test('Method levelUp should increase stats and reset health', () => {
    const hero = new Bowerman('Legolas');
    hero.health = 50;
    hero.levelUp();
    expect(hero.level).toBe(2);
    expect(hero.attack).toBe(30); // 25 * 1.2
    expect(hero.defence).toBe(30); // 25 * 1.2
    expect(hero.health).toBe(100);
  });

  test('Method levelUp should throw error if character is dead', () => {
    const hero = new Bowerman('Legolas');
    hero.health = 0;
    expect(() => hero.levelUp()).toThrow('Нельзя повысить уровень среднего');
  });

  test('Method damage should correctly lower health', () => {
    const hero = new Bowerman('Legolas'); // defence = 25
    hero.damage(40); // 40 * (1 - 0.25) = 30 dmg
    expect(hero.health).toBe(70);
  });

  test('Method damage should not set health below 0', () => {
    const hero = new Bowerman('Legolas');
    hero.damage(200);
    expect(hero.health).toBe(0);
  });

  test('Method damage should not do anything if health is already 0', () => {
    const hero = new Bowerman('Legolas');
    hero.health = 0;
    hero.damage(10);
    expect(hero.health).toBe(0);
  });
});
