import { toast } from 'sonner';

export const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

export function showDemoToast() {
  toast.info('This app is in demo mode — actions are disabled.', {
    id: 'demo-mode',
  });
}
