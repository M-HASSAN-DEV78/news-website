import toast from "react-hot-toast";

/**
 * Thin wrapper around react-hot-toast so the rest of the app depends on
 * one small hook instead of the library directly, and so copy stays
 * consistent (active voice, matches the action just taken).
 */
export function useToast() {
  return {
    success: (message) => toast.success(message),
    error: (message) => toast.error(typeof message === "string" ? message : message?.message || "Something went wrong."),
    info: (message) => toast(message),
    promise: (promise, messages) => toast.promise(promise, messages),
  };
}
