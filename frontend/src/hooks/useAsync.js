import { useEffect, useRef, useState } from 'react';

/**
 * Runs an async factory (typically a services/* call) and exposes
 * { data, isLoading, error }. Re-runs whenever a value in `deps` changes.
 * Guards against setting state after unmount / after a newer call resolves.
 */
export function useAsync(factory, deps = []) {
  const [state, setState] = useState({ data: null, isLoading: true, error: null });
  const callId = useRef(0);

  useEffect(() => {
    let isActive = true;
    const currentCall = ++callId.current;
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    factory()
      .then((data) => {
        if (isActive && currentCall === callId.current) {
          setState({ data, isLoading: false, error: null });
        }
      })
      .catch((error) => {
        if (isActive && currentCall === callId.current) {
          setState({ data: null, isLoading: false, error });
        }
      });

    return () => {
      isActive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
}
