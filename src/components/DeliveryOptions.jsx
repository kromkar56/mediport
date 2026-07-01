import { useState } from 'react';
import { useCartStore } from '../store/useCartStore';
import { Truck, Store, Clock, MapPin, IndianRupee, Calendar } from 'lucide-react';

export default function DeliveryOptions() {
  const {
    deliveryMethod,
    setDeliveryMethod,
    selectedAddress,
    selectedStore
  } = useCartStore();

  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');

  // Generate next 3 days for delivery
  const getDeliveryDates = () => {
    const dates = [];
    for (let i = 0; i < 3; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      dates.push({
        value: date.toISOString().split('T')[0],
        label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })
      });
    }
    return dates;
  };

  const timeSlots = [
    { value: '9-12', label: '9:00 AM - 12:00 PM', price: 0 },
    { value: '12-15', label: '12:00 PM - 3:00 PM', price: 0 },
    { value: '15-18', label: '3:00 PM - 6:00 PM', price: 0 },
    { value: '18-21', label: '6:00 PM - 9:00 PM', price: 20 },
    { value: 'express', label: 'Express (1-2 hours)', price: 50 }
  ];

  const deliveryOptions = [
    {
      id: 'delivery',
      title: 'Home Delivery',
      subtitle: 'Get medicines delivered to your doorstep',
      icon: Truck,
      basePrice: 30,
      estimatedTime: '2-4 hours',
      features: ['Contactless delivery', 'Real-time tracking', 'Prescription verification']
    },
    {
      id: 'pickup',
      title: 'Store Pickup',
      subtitle: 'Collect from nearby pharmacy',
      icon: Store,
      basePrice: 0,
      estimatedTime: '30 minutes',
      features: ['No delivery charges', 'Instant availability', 'Pharmacist consultation']
    }
  ];

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-header bg-gradient text-white" style={{background: 'linear-gradient(135deg, #17a2b8 0%, #6f42c1 100%)'}}>
        <div className="d-flex align-items-center">
          <Truck className="me-2" size={20} />
          <h6 className="mb-0">Delivery Options</h6>
        </div>
      </div>

      <div className="card-body">
        {/* Delivery Method Cards */}
        <div className="row g-3 mb-4">
          {deliveryOptions.map(option => {
            const IconComponent = option.icon;
            const isSelected = deliveryMethod === option.id;
            
            return (
              <div key={option.id} className="col-md-6">
                <div 
                  className={`card h-100 ${isSelected ? 'border-primary bg-light' : 'border'}`}
                  style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                  onClick={() => setDeliveryMethod(option.id)}
                >
                  <div className="card-body p-3">
                    <div className="d-flex align-items-start mb-3">
                      <div className={`rounded-circle p-2 me-3 ${isSelected ? 'bg-primary text-white' : 'bg-light'}`}>
                        <IconComponent size={20} />
                      </div>
                      <div className="flex-grow-1">
                        <h6 className="card-title mb-1">{option.title}</h6>
                        <p className="card-text small text-muted mb-2">{option.subtitle}</p>
                        
                        <div className="d-flex align-items-center mb-2">
                          <IndianRupee size={14} className="me-1" />
                          <span className="small fw-bold">
                            {option.basePrice === 0 ? 'Free' : `₹${option.basePrice}`}
                          </span>
                          <Clock size={14} className="ms-3 me-1" />
                          <span className="small text-muted">{option.estimatedTime}</span>
                        </div>
                      </div>
                      
                      {isSelected && (
                        <div className="text-primary">
                          <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center" style={{width: '20px', height: '20px'}}>
                            <span style={{fontSize: '12px'}}>✓</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="small">
                      {option.features.map((feature, idx) => (
                        <div key={idx} className="d-flex align-items-center mb-1">
                          <span className="text-success me-2">•</span>
                          <span className="text-muted">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Delivery-specific options */}
        {deliveryMethod === 'delivery' && (
          <div className="border rounded p-3 mb-3" style={{backgroundColor: '#f8f9fa'}}>
            <h6 className="d-flex align-items-center mb-3">
              <Calendar size={18} className="me-2" />
              Select Delivery Date & Time
            </h6>

            {/* Date Selection */}
            <div className="mb-3">
              <label className="form-label small">Delivery Date</label>
              <select 
                className="form-select"
                value={deliveryDate}
                onChange={(e) => setDeliveryDate(e.target.value)}
              >
                <option value="">Select delivery date</option>
                {getDeliveryDates().map(date => (
                  <option key={date.value} value={date.value}>
                    {date.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Time Slot Selection */}
            <div className="mb-3">
              <label className="form-label small">Time Slot</label>
              <div className="row g-2">
                {timeSlots.map(slot => (
                  <div key={slot.value} className="col-12">
                    <div 
                      className={`card ${selectedTimeSlot === slot.value ? 'border-primary bg-light' : 'border'}`}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setSelectedTimeSlot(slot.value)}
                    >
                      <div className="card-body p-2">
                        <div className="d-flex justify-content-between align-items-center">
                          <div className="d-flex align-items-center">
                            <Clock size={16} className="me-2 text-muted" />
                            <span className="small">{slot.label}</span>
                          </div>
                          <div className="d-flex align-items-center">
                            {slot.price > 0 && (
                              <span className="badge bg-warning text-dark me-2">+₹{slot.price}</span>
                            )}
                            {selectedTimeSlot === slot.value && (
                              <span className="text-primary">✓</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Address Display */}
            {selectedAddress && (
              <div className="alert alert-info py-2">
                <div className="d-flex align-items-start">
                  <MapPin size={16} className="me-2 mt-1" />
                  <div>
                    <strong>{selectedAddress.label}</strong>
                    <div className="small">{selectedAddress.line1}, {selectedAddress.city}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Pickup-specific options */}
        {deliveryMethod === 'pickup' && selectedStore && (
          <div className="border rounded p-3" style={{backgroundColor: '#f8f9fa'}}>
            <h6 className="d-flex align-items-center mb-3">
              <Store size={18} className="me-2" />
              Pickup Details
            </h6>

            <div className="card border-success">
              <div className="card-body p-3">
                <h6 className="card-title mb-2">{selectedStore.name}</h6>
                <div className="small text-muted mb-2">
                  <MapPin size={14} className="me-1" />
                  {selectedStore.address || `${selectedStore.distanceKm} km away`}
                </div>
                <div className="d-flex align-items-center">
                  <span className="badge bg-success me-2">Ready in 30 mins</span>
                  <span className="small text-muted">⭐ {selectedStore.rating}</span>
                </div>
              </div>
            </div>

            <div className="alert alert-success py-2 mt-3">
              <small>
                <strong>💡 Pickup Benefits:</strong> No delivery charges, instant availability, 
                and free consultation with our pharmacist!
              </small>
            </div>
          </div>
        )}

        {/* Delivery Summary */}
        <div className="card bg-light mt-3">
          <div className="card-body p-3">
            <div className="d-flex justify-content-between align-items-center">
              <span className="small text-muted">Delivery Charges:</span>
              <span className="fw-bold">
                {deliveryMethod === 'pickup' ? 'Free' : 
                 deliveryMethod === 'delivery' ? `₹${30 + (timeSlots.find(s => s.value === selectedTimeSlot)?.price || 0)}` : 
                 '₹0'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
