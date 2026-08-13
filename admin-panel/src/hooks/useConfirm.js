import { useCallback, useState } from "react";

/**
 * Imperative confirm-dialog hook. Usage:
 *   const { confirm, confirmProps } = useConfirm();
 *   <ConfirmDialog {...confirmProps} />
 *   const ok = await confirm({ title, description, tone: "danger" });
 */
export function useConfirm() {
  const [state, setState] = useState({ open: false, resolve: null, options: {} });

  const confirm = useCallback((options = {}) => {
    return new Promise((resolve) => {
      setState({ open: true, resolve, options });
    });
  }, []);

  const handleClose = useCallback(
    (result) => {
      state.resolve?.(result);
      setState((s) => ({ ...s, open: false }));
    },
    [state]
  );

  return {
    confirm,
    confirmProps: {
      open: state.open,
      ...state.options,
      onConfirm: () => handleClose(true),
      onCancel: () => handleClose(false),
    },
  };
}
