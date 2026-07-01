import { useState, useEffect } from 'react';
import { Package, Truck, CheckCircle, Clock, MapPin, Phone } from 'lucide-react';

const trackingSteps = [
  {
    id: 'confirmed',
    title: 'Order Confirmed',
    description: 'Your order has been received and confirmed',
    icon: CheckCircle,
    time: '2 mins ago'
  },
  {
    id: 'preparing',
    title: 'Preparing Order',
    description: 'Pharmacist is preparing your medicines',
    icon: Package,
    time: 'In progress'
  },
  {
    id: 'dispatched',
    title: 'Out for Delivery',
    description: 'Your order is on the way',
    icon: Truck,
    time: 'Estimated in 45 mins'
  },
  {
    id: 'delivered',
    title: 'Delivered',
    description: 'Order delivered successfully',
    icon: CheckCircle,
    time: 'Pending'
  }
];

export default function DeliveryTracking({ order }) {
  const [currentStatus, setCurrentStatus] = useState(0);

  useEffect(() => {
    // Simulate order progress
    const timer = setInterval(() => {
      setCurrentStatus(prev => {
        if (prev < trackingSteps.length - 1) {
          return prev + 1;
        }
        clearInterval(timer);
        return prev;
      });
    }, 10000); // Progress every 10 seconds for demo

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="card shadow-sm border-0 mb-3">
      <div className="card-header bg-gradient text-white" style={{background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)'}}>
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <h6 className="mb-0">Order Tracking</h6>
            <small>Order ID: {order.order_id}</small>
          </div>
          <div className="text-end">
            <div className="small">Estimated Delivery</div>
            <div className="fw-bold">{order.estimated_delivery}</div>
          </div>
        </div>
      </div>

      <div className="card-body">
        {/* Delivery Person Info */}
        <div className="card bg-light mb-4">
          <div className="card-body p-3">
            <div className="d-flex align-items-center">
              <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3" style={{width: '50px', height: '50px'}}>
                <Truck size={24} />
              </div>
              <div className="flex-grow-1">
                <h6 className="mb-1">Delivery Partner: Raj Kumar</h6>
                <div className="small text-muted">Vehicle: MH 01 AB 1234</div>
              </div>
              <button className="btn btn-outline-primary btn-sm">
                <Phone size={16} className="me-1" />
                Call
              </button>
            </div>
          </div>
        </div>

        {/* Tracking Timeline */}
        <div className="tracking-timeline">
          {trackingSteps.map((step, index) => {
            const IconComponent = step.icon;
            const isCompleted = index <= currentStatus;
            const isCurrent = index === currentStatus;
            
            return (
              <div key={step.id} className="d-flex mb-4">
                <div className="d-flex flex-column align-items-center me-3">
                  <div 
                    className={`rounded-circle d-flex align-items-center justify-content-center ${
                      isCompleted ? 'bg-success text-white' : 
                      isCurrent ? 'bg-primary text-white' : 'bg-light text-muted'
                    }`}
                    style={{width: '40px', height: '40px'}}
                  >
                    <IconComponent size={20} />
                  </div>
                  {index < trackingSteps.length - 1 && (
                    <div 
                      className={`mt-2 ${isCompleted ? 'bg-success' : 'bg-light'}`}
                      style={{width: '2px', height: '40px'}}
                    />
                  )}
                </div>
                
                <div className="flex-grow-1">
                  <h6 className={`mb-1 ${isCompleted ? 'text-success' : isCurrent ? 'text-primary' : 'text-muted'}`}>
                    {step.title}
                  </h6>
                  <p className="small text-muted mb-1">{step.description}</p>
                  <div className="small">
                    {isCurrent && (
                      <span className="badge bg-primary me-2">Current</span>
                    )}
                    <Clock size={12} className="me-1" />
                    {step.time}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Location */}
        <div className="card border-primary">
          <div className="card-body p-3">
            <div className="d-flex align-items-center mb-2">
              <MapPin size={18} className="text-primary me-2" />
              <h6 className="mb-0">Live Location</h6>
            </div>
            <div className="bg-light rounded p-3 text-center">
              <div className="text-muted mb-2">📍 Delivery partner is 2.5 km away</div>
              <div className="small text-success">
                🚚 Moving towards your location • ETA: 15 minutes
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="mt-4">
          <h6 className="mb-3">Order Summary</h6>
          <div className="small">
            <div className="d-flex justify-content-between mb-1">
              <span>Items Total:</span>
              <span>₹{order.total_amount - 30}</span>
            </div>
            <div className="d-flex justify-content-between mb-1">
              <span>Delivery Charges:</span>
              <span>₹30</span>
            </div>
            <hr className="my-2" />
            <div className="d-flex justify-content-between fw-bold">
              <span>Total Paid:</span>
              <span>₹{order.total_amount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
