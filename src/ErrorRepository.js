class ErrorRepository {
  constructor() {
    this.errors = new Map([
      [400, 'Bad Request'],
      [404, 'Not Found'],
      [500, 'Internal Server Error']
    ]);
  }

  // Возвращает текст ошибки или 'Unknown error'
  translate(code) {
    if (this.errors.has(code)) {
      return this.errors.get(code);
    }
    return 'Unknown error';
  }
}

module.exports = ErrorRepository;
