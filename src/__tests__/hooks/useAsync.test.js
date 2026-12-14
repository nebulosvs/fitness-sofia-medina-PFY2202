/** Pruebas del hook useAsync: carga, éxito, error, reintento y cambios de dependencias. */
import { act, renderHook, waitFor } from '@testing-library/react';
import { useAsync } from '../../hooks/useAsync.js';

describe('useAsync', () => {
  test('pasa de loading a success con los datos', async () => {
    const { result } = renderHook(() => useAsync(() => Promise.resolve('datos'), []));

    expect(result.current.status).toBe('loading');
    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(result.current.data).toBe('datos');
  });

  test('expone el error y permite reintentar', async () => {
    const fn = jest.fn().mockRejectedValueOnce(new Error('falló')).mockResolvedValueOnce('ok');
    const { result } = renderHook(() => useAsync(fn, []));

    await waitFor(() => expect(result.current.status).toBe('error'));
    expect(result.current.error.message).toBe('falló');

    act(() => result.current.retry());
    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(result.current.data).toBe('ok');
    expect(fn).toHaveBeenCalledTimes(2);
  });

  test('vuelve a ejecutar cuando cambian las dependencias', async () => {
    const { result, rerender } = renderHook(({ id }) => useAsync(() => Promise.resolve(`id-${id}`), [id]), {
      initialProps: { id: 1 },
    });
    await waitFor(() => expect(result.current.data).toBe('id-1'));

    rerender({ id: 2 });
    await waitFor(() => expect(result.current.data).toBe('id-2'));
  });

  test('ignora resultados que llegan después de desmontar', async () => {
    let resolve;
    let reject;
    const pending = () => new Promise((res, rej) => { resolve = res; reject = rej; });

    const ok = renderHook(() => useAsync(pending, []));
    ok.unmount();
    await act(async () => resolve('tarde'));
    expect(ok.result.current.status).toBe('loading');

    const fail = renderHook(() => useAsync(pending, []));
    fail.unmount();
    await act(async () => reject(new Error('tarde')));
    expect(fail.result.current.status).toBe('loading');
  });
});
