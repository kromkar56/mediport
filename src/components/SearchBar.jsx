import { useState, useEffect, useMemo, useContext } from 'react';
import { useProducts } from '../hooks/useProducts';
import { useCartStore } from '../store/useCartStore';
import { ToastContext } from '../context/ToastContext';
import { Search, Camera, ShoppingCart, Package } from 'lucide-react';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const { products, loading, error, searchProducts } = useProducts();
  const addItem = useCartStore(state => state.addItem);
  const getTotalItems = useCartStore(state => state.getTotalItems);
  const toastContext = useContext(ToastContext);
  const addToast = toastContext?.addToast;

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  // Search when debounced query changes
  useEffect(() => {
    if (debouncedQuery) {
      searchProducts(debouncedQuery);
    }
  }, [debouncedQuery, searchProducts]);

  // Filter products based on query
  const filteredProducts = useMemo(() => {
    if (!query.trim()) return [];
    return products.slice(0, 6);
  }, [products, query]);

  const [addedItems, setAddedItems] = useState(new Set());

  const handleAddToCart = (product) => {
    console.log('Adding to cart:', product);
    addItem(product, 1);

    // Add visual feedback
    setAddedItems(prev => new Set([...prev, product.id]));

    // Show toast notification
    if (addToast) {
      addToast(`${product.name} added to cart!`, 'cart', 2000);
    }

    // Remove visual feedback after 2 seconds
    setTimeout(() => {
      setAddedItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(product.id);
        return newSet;
      });
    }, 2000);
  };

  const handleScanBarcode = () => {
    // TODO: Implement barcode scanning
    alert('Barcode scanning feature coming soon!');
  };

  return (
    <div className="card shadow-sm border-0 mb-4">
      <div className="card-header bg-gradient text-white" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <Search className="me-2" size={20} />
            <h5 className="mb-0">Smart Medicine Search</h5>
          </div>
          {getTotalItems() > 0 && (
            <div className="d-flex align-items-center">
              <ShoppingCart size={18} className="me-1" />
              <span className="badge bg-light text-dark notification-badge">{getTotalItems()}</span>
            </div>
          )}
        </div>
      </div>

      <div className="card-body">
        <div className="input-group mb-3">
          <span className="input-group-text bg-light border-end-0">
            <Search size={18} className="text-muted" />
          </span>
          <input
            type="text"
            className="form-control border-start-0 ps-0"
            placeholder="Search medicines by name, brand, or barcode..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{boxShadow: 'none'}}
          />
          <button
            className="btn btn-outline-secondary"
            onClick={handleScanBarcode}
            title="Scan Barcode"
          >
            <Camera size={18} />
          </button>
        </div>

        {query && loading && (
          <div className="text-center py-3">
            <div className="spinner-border spinner-border-sm text-primary me-2" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            Searching medicines...
          </div>
        )}

        {/* Only show error when user has actually searched and it failed */}
        {query && error && (
          <div className="alert alert-danger py-2">
            <small>{error}</small>
          </div>
        )}

        {filteredProducts.length > 0 && !loading && (
          <div>
            <h6 className="text-muted mb-3">
              <Package size={16} className="me-1" />
              Search Results ({filteredProducts.length})
            </h6>
            <div className="row g-2">
              {filteredProducts.map((product) => (
                <div key={product.id} className="col-12 search-result-item">
                  <div className="card border-0 bg-light card-hover">
                    <div className="card-body p-3">
                      <div className="d-flex justify-content-between align-items-start">
                        <div className="flex-grow-1">
                          <h6 className="card-title mb-1">{product.name}</h6>
                          <div className="small text-muted mb-2">
                            <span className="badge bg-secondary me-2">{product.brand}</span>
                            <span>Barcode: {product.barcode}</span>
                          </div>
                          <div className="d-flex align-items-center">
                            <span className="h6 text-success mb-0 me-2">₹{product.price}</span>
                            <span className={`badge ${product.availability === 'In Stock' ? 'bg-success' : 'bg-warning'}`}>
                              {product.availability}
                            </span>
                          </div>
                        </div>

                        <button
                          className={`btn btn-sm ms-3 ${
                            addedItems.has(product.id)
                              ? 'btn-success'
                              : 'btn-outline-success'
                          }`}
                          onClick={() => handleAddToCart(product)}
                          disabled={product.availability === 'Out of Stock'}
                        >
                          <ShoppingCart size={14} className="me-1" />
                          {addedItems.has(product.id) ? '✓ Added!' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {query && filteredProducts.length === 0 && !loading && !error && (
          <div className="text-center py-4">
            <Package size={48} className="text-muted mb-2" />
            <p className="text-muted mb-0">No medicines found for "{query}"</p>
            <small className="text-muted">Try searching with different keywords</small>
          </div>
        )}

        {!query && (
          <div className="text-center py-4">
            <Search size={48} className="text-muted mb-2" />
            <p className="text-muted mb-0">Start typing to search for medicines</p>
            <small className="text-muted">Search by name, brand, or barcode</small>
          </div>
        )}
      </div>
    </div>
  );
}
