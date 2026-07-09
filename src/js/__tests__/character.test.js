import Character from '../class/Character';
import Bowerman from '../class/Bowerman';
import Swordsman from '../class/Swordsman';
import Magician from '../class/Magician';
import Daemon from '../class/Daemon';
import Undead from '../class/Undead';
import Zombie from '../class/Zombie';



describe('Тестирование создания персонажей и валидации конструктора', () => {
  test('Должен успешно создаваться корректный персонаж Bowerman', () => {
    const hero = new Bowerman('Bouman');
    expect(hero).toEqual({
      name: 'Bouman',
      type: 'Лучник',
      health: 100,
      level: 1,
      attack: 25,
      defence: 25,
    });
  });

  test('Должен выбрасывать ошибку, если имя слишком короткое (1 символ)', () => {
    expect(() => new Bowerman('A')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('Должен выбрасывать ошибку, если имя слишком длинное (более 10 символов)', () => {
    expect(() => new Bowerman('VeryLongNameHere')).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('Должен выбрасывать ошибку, если передан не строковый тип имени', () => {
    expect(() => new Bowerman(123)).toThrow('Имя должно быть строкой от 2 до 10 символов');
  });

  test('Должен выбрасывать ошибку, если передан некорректный тип персонажа', () => {
    expect(() => new Character('Hero', 'Орк')).toThrow('Некорректный тип персонажа');
  });

  test('Все дочерние классы должны корректно инициализировать свои свойства', () => {
    expect(new Swordsman('Boumaran').type).toBe('Мечник');
    expect(new Magician('Medik').attack).toBe(10);
    expect(new Daemon('lucif').defence).toBe(40);
    expect(new Undead('Undeaden').attack).toBe(25);
    expect(new Zombie('Zombis').defence).toBe(10);
  });
});

describe('Тестирование levelUp и damage', () => {
  test('Метод levelUp должен повышать уровень и восстанавливать здоровье до 100', () => {
    const hero = new Bowerman('Bouman');
    hero.health = 50;
    hero.levelUp();
    expect(hero.level).toBe(2);
    expect(hero.attack).toBe(30); 
    expect(hero.defence).toBe(30); 
    expect(hero.health).toBe(100);
  });

  test('Метод levelUp должен выбрасывать ошибку, если показатель жизни равен 0 (health === 0)', () => {
    const hero = new Bowerman('Bouman');
    hero.health = 0;
    expect(() => hero.levelUp()).toThrow('Нельзя повысить уровень среднего');
  });

  test('Метод damage должен корректно рассчитывать и уменьшать здоровье с учетом защиты', () => {
    const hero = new Bowerman('Bouman'); 
    hero.damage(40); 
    expect(hero.health).toBe(70);
  });

  test('Метод damage не должен опускать показатель здоровья ниже 0', () => {
    const hero = new Bowerman('Bouman');
    hero.damage(200);
    expect(hero.health).toBe(0);
  });

  test('Метод damage не должен ничего делать, если уровень жизни 0 (health === 0)', () => {
    const hero = new Bowerman('Bouman');
    hero.health = 0;
    hero.damage(50);
    expect(hero.health).toBe(0);
  });
});
