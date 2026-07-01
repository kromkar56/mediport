import { useState } from 'react';
import { useCartStore } from '../store/useCartStore';
import { useAddressStore } from '../store/useAddressStore';
import { orderService } from '../services/api';
import DeliveryOptions from './DeliveryOptions';
import DeliveryTracking from './DeliveryTracking';
import { ShoppingCart, CreditCard, CheckCircle, Minus, Plus, Trash2 } from 'lucide-react';

export default function OrderFlow() {
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);
  
  const {
    items: cart,
    deliveryMethod,
    selectedAddress,
    selectedStore,
    setSelectedAddress,
    removeItem,
    updateQuantity,
    getTotalAmount,
    getTotalItems,
    clearCart,
    getCartSummary
  } = useCartStore();
  
  const addresses = useAddressStore(s => s.addresses);

  const placeOrder = async () => {
    const summary = getCartSummary();
    
    if (!summary.isValid) {
      alert('Please complete your order details');
      return;
    }

    setIsPlacingOrder(true);
    
    try {
      const orderData = {
        items: cart,
        delivery_method: deliveryMethod,
        address: selectedAddress,
        store: selectedStore,
        total: getTotalAmount()
      };

      const result = await orderService.createOrder(orderData);
      
      if (result.success) {
        setOrderSuccess(result);
        clearCart();
      }
    } catch (error) {
      console.error('Failed to place order:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setIsPlacingOrder(false);
    }
  };

  if (orderSuccess) {
    return (
      <>
        <div className="card shadow-sm border-0 mb-3">
          <div className="card-body text-center py-4">
            <CheckCircle size={64} className="text-success mb-3" />
            <h4 className="text-success mb-3">Order Placed Successfully!</h4>
            <div className="mb-4">
              <p className="mb-2"><strong>Order ID:</strong> {orderSuccess.order_id}</p>
              <p className="mb-2"><strong>Status:</strong> {orderSuccess.status}</p>
              <p className="mb-0"><strong>Estimated:</strong> {orderSuccess.estimated_delivery}</p>
            </div>
            <div className="d-flex gap-2 justify-content-center">
              <button 
                className="btn btn-outline-primary"
                onClick={() => setOrderSuccess(null)}
              >
                Place Another Order
              </button>
              <button className="btn btn-success">
                Track Order
              </button>
            </div>
          </div>
        </div>
        
        {/* Show delivery tracking for delivery orders */}
        {deliveryMethod === 'delivery' && (
          <DeliveryTracking order={{...orderSuccess, total_amount: getTotalAmount()}} />
        )}
      </>
    );
  }

  return (
    <div className="card shadow-sm border-0 mb-3">
      <div className="card-header bg-gradient text-white" style={{background: 'linear-gradient(135deg, #fd7e14 0%, #e83e8c 100%)'}}>
        <div className="d-flex align-items-center">
          <ShoppingCart className="me-2" size={20} />
          <h5 className="mb-0">Order Management</h5>
          {getTotalItems() > 0 && (
            <span className="badge bg-light text-dark ms-2">{getTotalItems()} items</span>
          )}
        </div>
      </div>
      
      <div className="card-body">
        {/* Cart Items */}
        <div className="mb-4">
          <h6 className="d-flex align-items-center mb-3">
            <ShoppingCart size={18} className="me-2" />
            Shopping Cart ({getTotalItems()} items)
          </h6>
          
          {cart.length === 0 ? (
            <div className="text-center py-4">
              <ShoppingCart size={48} className="text-muted mb-3" />
              <p className="text-muted mb-0">Your cart is empty</p>
              <small className="text-muted">Add medicines from the search tab</small>
            </div>
          ) : (
            <div>
              {cart.map(item => (
                <div key={item.id} className="card border mb-2">
                  <div className="card-body p-3">
                    <div className="d-flex justify-content-between align-items-start">
                      <div className="flex-grow-1">
                        <h6 className="card-title mb-1">{item.name}</h6>
                        <div className="small text-muted mb-2">{item.brand}</div>
                        <div className="text-success fw-bold">₹{item.price} each</div>
                      </div>
                      
                      <div className="d-flex align-items-center">
                        <div className="btn-group me-3" role="group">
                          <button 
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus size={14} />
                          </button>
                          <span className="btn btn-outline-secondary btn-sm disabled">
                            {item.quantity}
                          </span>
                          <button 
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        
                        <div className="text-end me-3">
                          <div className="fw-bold">₹{item.price * item.quantity}</div>
                        </div>
                        
                        <button 
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="card bg-light">
                <div className="card-body p-3">
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="mb-0">Total Amount:</h6>
                    <h5 className="mb-0 text-success">₹{getTotalAmount()}</h5>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <>
            {/* Enhanced Delivery Options */}
            <DeliveryOptions />

            {/* Address Selection for Delivery */}
            {deliveryMethod === 'delivery' && (
              <div className="card shadow-sm border-0 mb-4">
                <div className="card-header">
                  <h6 className="mb-0">Select Delivery Address</h6>
                </div>
                <div className="card-body">
                  {addresses.length === 0 ? (
                    <div className="alert alert-info">
                      <small>No saved addresses. Add one in the Addresses section.</small>
                    </div>
                  ) : (
                    <select 
                      className="form-select"
                      value={selectedAddress?.id || ''}
                      onChange={(e) => setSelectedAddress(addresses.find(a => a.id === parseInt(e.target.value)))}
                    >
                      <option value="">Select delivery address</option>
                      {addresses.map(addr => (
                        <option key={addr.id} value={addr.id}>
                          {addr.label} - {addr.line1}, {addr.city}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>
            )}

            {/* Place Order Button */}
            <div className="d-grid">
              <button 
                className="btn btn-success btn-lg"
                onClick={placeOrder}
                disabled={isPlacingOrder || !getCartSummary().isValid}
              >
                {isPlacingOrder ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" />
                    Placing Order...
                  </>
                ) : (
                  <>
                    <CreditCard size={18} className="me-2" />
                    Place Order - ₹{getTotalAmount()}
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
