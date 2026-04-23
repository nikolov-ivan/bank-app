import { Outlet } from 'react-router';
import { BankProvider } from '../context/BankContext';
import { Toaster } from 'sonner';

export default function RootLayout() {
  return (
    <BankProvider>
      <div className="min-h-screen bg-gray-50" data-testid="root-layout">
        <Outlet />
        <Toaster position="top-right" richColors />
      </div>
    </BankProvider>
  );
}
