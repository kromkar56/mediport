import { useCartStore } from '../store/useCartStore';
import { ShoppingCart, IndianRupee } from 'lucide-react';

export default function FloatingCart({ onCartClick }) {
  const { getTotalItems, getTotalAmount } = useCartStore();
  const totalItems = getTotalItems();
  const totalAmount = getTotalAmount();

  if (totalItems === 0) return null;

  return (
    <div 
      className="position-fixed bottom-0 end-0 m-4"
      style={{ zIndex: 1040 }}
    >
      <button
        className="btn btn-primary btn-lg shadow-lg position-relative floating-cart"
        onClick={onCartClick}
        style={{
          borderRadius: '50px',
          padding: '12px 20px'
        }}
      >
        <div className="d-flex align-items-center">
          <ShoppingCart size={24} className="me-2" />
          <div className="text-start">
            <div className="small fw-bold">{totalItems} items</div>
            <div className="d-flex align-items-center">
              <IndianRupee size={14} />
              <span>{totalAmount}</span>
            </div>
          </div>
        </div>
        
        {/* Animated badge */}
        <span className="position-absolute top-0 start-0 translate-middle badge rounded-pill bg-danger">
          {totalItems}
        </span>
      </button>
    </div>
  );
}
