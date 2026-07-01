import { usePharmacies } from '../hooks/usePharmacies';
import { useCartStore } from '../store/useCartStore';
import MapView from './MapView';
import { MapPin, Star, Navigation, Phone, Clock } from 'lucide-react';

export default function StoreDiscovery() {
  const { pharmacies, loading, error, userLocation, refetch } = usePharmacies();
  const { setSelectedStore, selectedStore } = useCartStore();

  const handleSelectStore = (store) => {
    setSelectedStore(store);
  };

  return (
    <div className="card shadow-sm border-0 mb-3">
      <div className="card-header bg-gradient text-white" style={{background: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)'}}>
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center">
            <MapPin className="me-2" size={20} />
            <h6 className="mb-0">Nearby Pharmacies</h6>
          </div>
          <button
            className="btn btn-outline-light btn-sm"
            onClick={refetch}
            disabled={loading}
          >
            <Navigation size={14} />
          </button>
        </div>
      </div>

      <div className="card-body p-0">
        {/* Map View — uses OpenStreetMap, no API key needed */}
        <div style={{ height: '250px', overflow: 'hidden' }}>
          <MapView center={userLocation || null} />
        </div>

        <div className="p-3">
          {loading && (
            <div className="text-center py-3">
              <div className="spinner-border spinner-border-sm text-success me-2" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              Finding nearby pharmacies...
            </div>
          )}


          {!loading && pharmacies.length === 0 && (
            <div className="text-center py-3">
              <MapPin size={32} className="text-muted mb-2" />
              <p className="text-muted mb-0">No pharmacies found nearby</p>
            </div>
          )}

          {pharmacies.length > 0 && (
            <div>
              <div className="d-flex align-items-center justify-content-between mb-3">
                <small className="text-muted">
                  Found {pharmacies.length} pharmacies nearby
                </small>
                {userLocation && (
                  <small className="text-success">
                    📍 Location detected
                  </small>
                )}
              </div>

              <div className="pharmacy-list" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                {pharmacies.map(pharmacy => (
                  <div
                    key={pharmacy.id}
                    className={`card border mb-2 ${selectedStore?.id === pharmacy.id ? 'border-success bg-light' : ''}`}
                    style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                    onClick={() => handleSelectStore(pharmacy)}
                  >
                    <div className="card-body p-3">
                      <div className="d-flex justify-content-between align-items-start">
                        <div className="flex-grow-1">
                          <h6 className="card-title mb-1">{pharmacy.name}</h6>

                          <div className="d-flex align-items-center mb-2">
                            <Star size={14} className="text-warning me-1" />
                            <span className="small me-3">{pharmacy.rating}</span>
                            <MapPin size={14} className="text-muted me-1" />
                            <span className="small text-muted">{pharmacy.distanceKm} km</span>
                          </div>

                          {pharmacy.address && (
                            <p className="small text-muted mb-2">{pharmacy.address}</p>
                          )}

                          <div className="d-flex align-items-center">
                            <Clock size={12} className="text-success me-1" />
                            <span className="small text-success">Open 24/7</span>
                            {pharmacy.phone && (
                              <>
                                <Phone size={12} className="text-muted ms-3 me-1" />
                                <span className="small text-muted">{pharmacy.phone}</span>
                              </>
                            )}
                          </div>
                        </div>

                        {selectedStore?.id === pharmacy.id && (
                          <div className="ms-2">
                            <span className="badge bg-success">Selected</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
