/* global describe, test, expect, beforeEach */
const ErrorRepository = require('../ErrorRepository');

describe('ErrorRepository class', () => {
  let repository;

  beforeEach(() => {
    repository = new ErrorRepository();
  });

  test('translate должен возвращать описание для существующего кода', () => {
    expect(repository.translate(404)).toBe('Not Found');
    expect(repository.translate(400)).toBe('Bad Request');
  });

  test('translate должен возвращать "Unknown error" для несуществующего кода', () => {
    expect(repository.translate(999)).toBe('Unknown error');
  });
});
