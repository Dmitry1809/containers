class Team {
  constructor() {
    this.members = new Set();
  }

  // Добавляет одного персонажа. Если он уже есть, выбрасывает ошибку.
  add(character) {
    if (this.members.has(character)) {
      throw new Error('Данный персонаж уже присутствует в команде!');
    }
    this.members.add(character);
  }

  // Добавляет произвольное количество персонажей без генерации ошибок при дублировании
  addAll(...characters) {
    characters.forEach((character) => this.members.add(character));
  }

  // Конвертирует Set в обычный массив
  toArray() {
    return Array.from(this.members);
  }
}

module.exports = Team;
