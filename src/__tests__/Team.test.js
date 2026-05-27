/* global describe, test, expect, beforeEach */
const Team = require('../Team');

// Класс-заглушка для тестирования
class Character {
  constructor(name) {
    this.name = name;
  }
}

describe('Team class', () => {
  let team;
  let bowman;
  let swordsman;

  beforeEach(() => {
    team = new Team();
    bowman = new Character('Bowman');
    swordsman = new Character('Swordsman');
  });

  test('add должен успешно добавлять уникального персонажа', () => {
    team.add(bowman);
    expect(team.members.has(bowman)).toBe(true);
    expect(team.members.size).toBe(1);
  });

  test('add должен выбрасывать ошибку при добавлении дубликата', () => {
    team.add(bowman);
    expect(() => team.add(bowman)).toThrow('Данный персонаж уже присутствует в команде!');
  });

  test('addAll должен добавлять несколько разных персонажей', () => {
    team.addAll(bowman, swordsman);
    expect(team.members.size).toBe(2);
    expect(team.members.has(bowman)).toBe(true);
    expect(team.members.has(swordsman)).toBe(true);
  });

  test('addAll должен игнорировать дубликаты и не выбрасывать ошибку', () => {
    team.addAll(bowman, swordsman, bowman);
    expect(team.members.size).toBe(2);
  });

  test('toArray должен корректно конвертировать Set в массив', () => {
    team.addAll(bowman, swordsman);
    const result = team.toArray();
    expect(Array.isArray(result)).toBe(true);
    expect(result).toEqual([bowman, swordsman]);
  });
});
