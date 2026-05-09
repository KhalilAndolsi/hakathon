import { toast } from "sonner";

export function useToast() {
  return {
    success: (message: string, options?: Record<string, any>) =>
      toast.success(message, options),
    error: (message: string, options?: Record<string, any>) =>
      toast.error(message, options),
    info: (message: string, options?: Record<string, any>) =>
      toast.info(message, options),
    warning: (message: string, options?: Record<string, any>) =>
      toast.warning(message, options),
    loading: (message: string, options?: Record<string, any>) =>
      toast.loading(message, options),
    promise: <T,>(
      promise: Promise<T>,
      options?: {
        loading?: string;
        success?: string;
        error?: string;
      }
    ) => toast.promise(promise, options),
    dismiss: () => toast.dismiss(),
  };
}
