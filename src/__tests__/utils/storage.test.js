/** Pruebas de la persistencia en localStorage. */
import { loadState, saveState, STORAGE_KEY } from '../../utils/storage.js';

const fallback = { profile: null, plan: [] };

describe('storage', () => {
  afterEach(() => jest.restoreAllMocks());

  test('devuelve el valor inicial si no hay nada guardado', () => {
    expect(loadState(fallback)).toBe(fallback);
  });

  test('guarda y vuelve a leer el estado', () => {
    const state = { profile: { name: 'Sofía' }, plan: [{ id: '1' }] };
    saveState(state);

    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY))).toEqual(state);
    expect(loadState(fallback)).toEqual(state);
  });

  test('ignora datos dañados y usa el valor inicial', () => {
    window.localStorage.setItem(STORAGE_KEY, '{no es json');
    expect(loadState(fallback)).toBe(fallback);
  });

  test('no se cae si localStorage no permite guardar', () => {
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });

    expect(() => saveState(fallback)).not.toThrow();
  });
});
