import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Nginx : http://88.223.92.93:81/
import App from './App.tsx'
import './i18n';
import { ToastContainer } from 'react-toastify';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from './context/AuthContext.tsx';
const queryClient = new QueryClient();
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastContainer position='top-center' className={'ltr'} />
    <AuthProvider>
      <QueryClientProvider client={queryClient}>

        <App />
      </QueryClientProvider>
    </AuthProvider>
  </StrictMode >,
)
