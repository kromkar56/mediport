import { useState, useContext } from 'react';
import { useCartStore } from '../store/useCartStore';
import { ToastContext } from '../context/ToastContext';
import { ShoppingCart } from 'lucide-react';

export default function AlternativeMedicines() {
  const [selectedMedicine, setSelectedMedicine] = useState('');
  const [alternatives, setAlternatives] = useState([]);
  const [loading, setLoading] = useState(false);
  const [addedItems, setAddedItems] = useState(new Set());

  const addItem = useCartStore(state => state.addItem);
  const toastContext = useContext(ToastContext);
  const addToast = toastContext?.addToast;

  const commonMedicines = [
    'Paracetamol 500mg',
    'Ibuprofen 200mg',
    'Amoxicillin 500mg',
    'Crocin 650mg',
    'Dolo 650mg',
    'Azithromycin 500mg'
  ];

  const findAlternatives = async () => {
    if (!selectedMedicine) {
      alert('Please select a medicine');
      return;
    }

    setLoading(true);
    setAlternatives([]);

    setTimeout(() => {
      const mockAlternatives = [
        {
          id: `alt-1-${selectedMedicine}`,
          name: `Generic ${selectedMedicine}`,
          brand: 'Generic Brand',
          price: 25,
          savings: 50,
          availability: 'In Stock',
          composition: selectedMedicine
        },
        {
          id: `alt-2-${selectedMedicine}`,
          name: `Calpol ${selectedMedicine.split(' ')[1] || '500mg'}`,
          brand: 'GSK',
          price: 45,
          savings: 30,
          availability: 'In Stock',
          composition: selectedMedicine
        },
        {
          id: `alt-3-${selectedMedicine}`,
          name: `Metacin ${selectedMedicine.split(' ')[1] || '500mg'}`,
          brand: 'Cipla',
          price: 35,
          savings: 40,
          availability: 'Limited Stock',
          composition: selectedMedicine
        }
      ];

      setAlternatives(mockAlternatives);
      setLoading(false);
    }, 1000);
  };

  const handleAddToCart = (medicine) => {
    addItem(
      {
        id: medicine.id,
        name: medicine.name,
        brand: medicine.brand,
        price: medicine.price,
        availability: medicine.availability,
      },
      1
    );

    setAddedItems(prev => new Set([...prev, medicine.id]));

    if (addToast) {
      addToast(`${medicine.name} added to cart!`, 'cart', 2000);
    }

    setTimeout(() => {
      setAddedItems(prev => {
        const s = new Set(prev);
        s.delete(medicine.id);
        return s;
      });
    }, 2000);
  };

  return (
    <div className="card mb-3">
      <div className="card-header">
        <h5 className="mb-0">💊 Alternative Medicine Finder</h5>
      </div>
      <div className="card-body">
        <div className="mb-3">
          <label className="form-label">Select Medicine</label>
          <select
            className="form-select"
            value={selectedMedicine}
            onChange={(e) => setSelectedMedicine(e.target.value)}
          >
            <option value="">Choose a medicine...</option>
            {commonMedicines.map((med, idx) => (
              <option key={idx} value={med}>{med}</option>
            ))}
          </select>
        </div>

        <div className="d-grid mb-3">
          <button
            className="btn btn-primary"
            onClick={findAlternatives}
            disabled={loading || !selectedMedicine}
          >
            {loading ? 'Finding Alternatives...' : 'Find Cheaper Alternatives'}
          </button>
        </div>

        {alternatives.length > 0 && (
          <div>
            <h6 className="mb-3">💰 Money-Saving Alternatives for {selectedMedicine}</h6>
            {alternatives.map(alt => (
              <div key={alt.id} className="border rounded p-3 mb-2">
                <div className="d-flex justify-content-between align-items-start">
                  <div className="flex-grow-1">
                    <h6 className="mb-1">{alt.name}</h6>
                    <div className="small text-muted mb-1">Brand: {alt.brand}</div>
                    <div className="small text-muted mb-2">Composition: {alt.composition}</div>

                    <div className="d-flex align-items-center mb-2">
                      <span className="badge bg-success me-2">Save ₹{alt.savings}</span>
                      <span className="badge bg-info me-2">{alt.availability}</span>
                    </div>

                    <div className="d-flex align-items-center">
                      <strong className="text-success me-2">₹{alt.price}</strong>
                      <small className="text-muted text-decoration-line-through">₹{alt.price + alt.savings}</small>
                    </div>
                  </div>

                  <div className="ms-3">
                    <button
                      className={`btn btn-sm ${addedItems.has(alt.id) ? 'btn-success' : 'btn-outline-success'}`}
                      onClick={() => handleAddToCart(alt)}
                      disabled={alt.availability === 'Out of Stock'}
                    >
                      <ShoppingCart size={14} className="me-1" />
                      {addedItems.has(alt.id) ? '✓ Added!' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <div className="alert alert-info mt-3">
              <small>
                <strong>💡 Tip:</strong> Generic medicines contain the same active ingredients as branded ones
                but cost significantly less. Always consult your doctor before switching medications.
              </small>
            </div>
          </div>
        )}

        {alternatives.length === 0 && !loading && selectedMedicine && (
          <div className="text-muted text-center py-3">
            Click "Find Alternatives" to see cheaper options
          </div>
        )}
      </div>
    </div>
  );
}
