import { useState, useEffect } from 'react';
import { CheckCircle, ShoppingCart } from 'lucide-react';

export const ToastContainer = ({ toasts, removeToast }) => {
  if (toasts.length === 0) return null;

  return (
    <div 
      className="position-fixed top-0 end-0 p-3" 
      style={{ zIndex: 1050, marginTop: '80px' }}
    >
      {toasts.map(toast => (
        <Toast 
          key={toast.id} 
          toast={toast} 
          onRemove={() => removeToast(toast.id)} 
        />
      ))}
    </div>
  );
};

const Toast = ({ toast, onRemove }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation
    setTimeout(() => setIsVisible(true), 10);
  }, []);

  const handleRemove = () => {
    setIsVisible(false);
    setTimeout(onRemove, 300);
  };

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return <CheckCircle size={20} className="text-success" />;
      case 'cart':
        return <ShoppingCart size={20} className="text-primary" />;
      default:
        return <CheckCircle size={20} className="text-success" />;
    }
  };

  return (
    <div 
      className={`toast show mb-2 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      style={{ 
        transition: 'all 0.3s ease',
        transform: isVisible ? 'translateX(0)' : 'translateX(100%)',
        minWidth: '300px'
      }}
    >
      <div className="toast-header">
        <div className="me-2">
          {getIcon()}
        </div>
        <strong className="me-auto">MediPort</strong>
        <button 
          type="button" 
          className="btn-close" 
          onClick={handleRemove}
        />
      </div>
      <div className="toast-body">
        {toast.message}
      </div>
    </div>
  );
};
