import { useContext, useState } from 'react';
import { useCartStore } from '../store/useCartStore';
import { ToastContext } from '../context/ToastContext';
import { ShoppingCart } from 'lucide-react';

// Featured medicines with individual themed colors & emoji icons
const FEATURED_MEDICINES = [
  { id: 19, name: 'Dolo 650',             brand: 'Micro Labs',   price: 30,  tag: 'Fever & Pain',   emoji: '💊', color: '#667eea', light: '#eef0ff' },
  { id: 1,  name: 'Paracetamol 500mg',    brand: 'Cipla',        price: 25,  tag: 'Pain Relief',    emoji: '🔵', color: '#3a86ff', light: '#e8f2ff' },
  { id: 7,  name: 'Cetirizine 10mg',      brand: 'Sun Pharma',   price: 20,  tag: 'Allergy',        emoji: '🌿', color: '#2ec4b6', light: '#e8faf9' },
  { id: 5,  name: 'Ibuprofen 400mg',      brand: 'Abbott',       price: 45,  tag: 'Anti-inflammatory', emoji: '🔴', color: '#e63946', light: '#fdecea' },
  { id: 10, name: 'Omeprazole 20mg',      brand: 'AstraZeneca',  price: 65,  tag: 'Acidity',        emoji: '💛', color: '#f4a261', light: '#fff4e8' },
  { id: 14, name: 'Vitamin C 500mg',      brand: 'Himalaya',     price: 120, tag: 'Immunity',       emoji: '🍊', color: '#ff9f1c', light: '#fff5e6' },
  { id: 15, name: 'Vitamin D3 60000 IU',  brand: 'Sun Pharma',   price: 180, tag: 'Bone Health',    emoji: '☀️', color: '#ffb703', light: '#fffbe6' },
  { id: 12, name: 'Azithromycin 500mg',   brand: 'Cipla',        price: 150, tag: 'Antibiotic',     emoji: '💜', color: '#7b2d8b', light: '#f5e8ff' },
  { id: 8,  name: 'Metformin 500mg',      brand: 'Cipla',        price: 55,  tag: 'Diabetes',       emoji: '🟢', color: '#2a9d8f', light: '#e8f8f6' },
  { id: 9,  name: 'Atorvastatin 10mg',    brand: 'Pfizer',       price: 95,  tag: 'Cholesterol',    emoji: '❤️', color: '#e76f51', light: '#fff0eb' },
  { id: 13, name: 'Cough Syrup 100ml',    brand: 'Benadryl',     price: 75,  tag: 'Cold & Cough',   emoji: '🫁', color: '#4361ee', light: '#eaecff' },
  { id: 25, name: 'ORS Electrolyte',      brand: 'Electroral',   price: 25,  tag: 'Hydration',      emoji: '💧', color: '#0096c7', light: '#e0f7ff' },
];

export default function MedicineShowcase() {
  const addItem = useCartStore(state => state.addItem);
  const toastContext = useContext(ToastContext);
  const addToast = toastContext?.addToast;
  const [addedItems, setAddedItems] = useState(new Set());

  const handleAddToCart = (med) => {
    addItem({ id: med.id, name: med.name, brand: med.brand, price: med.price, availability: 'In Stock' }, 1);
    setAddedItems(prev => new Set([...prev, med.id]));
    if (addToast) addToast(`${med.name} added to cart!`, 'cart', 2000);
    setTimeout(() => {
      setAddedItems(prev => {
        const s = new Set(prev);
        s.delete(med.id);
        return s;
      });
    }, 2000);
  };

  return (
    <div className="mt-2">
      <h6 className="fw-semibold text-muted mb-3" style={{ letterSpacing: '0.5px' }}>
        🏥 Popular Medicines
      </h6>
      <div className="row g-3">
        {FEATURED_MEDICINES.map(med => (
          <div key={med.id} className="col-6 col-md-4 col-lg-3">
            <div
              className="card border-0 h-100"
              style={{
                borderRadius: '16px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                cursor: 'default',
                overflow: 'hidden',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.13)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.07)';
              }}
            >
              {/* Coloured banner with emoji */}
              <div
                style={{
                  background: `linear-gradient(135deg, ${med.color}22 0%, ${med.color}44 100%)`,
                  borderBottom: `3px solid ${med.color}33`,
                  padding: '20px 16px 14px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '2.4rem', lineHeight: 1, marginBottom: '6px' }}>
                  {med.emoji}
                </div>
                <span
                  className="badge"
                  style={{
                    background: med.color,
                    color: '#fff',
                    fontSize: '0.68rem',
                    borderRadius: '20px',
                    padding: '3px 10px',
                    fontWeight: 600,
                    letterSpacing: '0.3px',
                  }}
                >
                  {med.tag}
                </span>
              </div>

              {/* Card body */}
              <div className="card-body p-3 d-flex flex-column">
                <h6
                  className="mb-0 fw-semibold"
                  style={{ fontSize: '0.85rem', lineHeight: '1.3', color: '#1a1a2e' }}
                >
                  {med.name}
                </h6>
                <small className="text-muted mb-2" style={{ fontSize: '0.75rem' }}>
                  {med.brand}
                </small>
                <div className="d-flex align-items-center justify-content-between mt-auto">
                  <span className="fw-bold" style={{ color: med.color, fontSize: '1rem' }}>
                    ₹{med.price}
                  </span>
                  <button
                    className="btn btn-sm"
                    style={{
                      background: addedItems.has(med.id) ? '#2a9d8f' : med.color,
                      color: '#fff',
                      borderRadius: '8px',
                      padding: '4px 10px',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      border: 'none',
                      transition: 'background 0.2s ease',
                    }}
                    onClick={() => handleAddToCart(med)}
                  >
                    {addedItems.has(med.id) ? (
                      '✓ Added'
                    ) : (
                      <>
                        <ShoppingCart size={12} className="me-1" />
                        Add
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
