import { useEffect } from 'react';
import LoginPage from "./components/LoginPage.jsx";
import Dashboard from "./components/Dashboard";
import { useAuthStore } from './store/useAuthStore';
import { ToastContext } from './context/ToastContext';
import { useToast } from './hooks/useToast';
import { ToastContainer } from './components/Toast';
import './animations.css';

function App() {
  const { user, initialize } = useAuthStore();
  const { toasts, addToast, removeToast } = useToast();

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <ToastContext.Provider value={{ addToast }}>
      <div className="min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
        {user ? <Dashboard /> : <LoginPage />}
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </div>
    </ToastContext.Provider>
  );
}

export default App;
