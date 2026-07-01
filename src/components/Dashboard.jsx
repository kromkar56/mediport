import { useState, useRef, useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useCartStore } from '../store/useCartStore';

import PrescriptionUpload from './PrescriptionUpload';
import SearchBar from './SearchBar';
import OrderFlow from './OrderFlow';
import AlternativeMedicines from './AlternativeMedicines';
import MedicineShowcase from './MedicineShowcase';

import FloatingCart from './FloatingCart';
import Profile from './Profile';
import Addresses from './Addresses';
import { Search, FileText, Pill, ShoppingCart, Bell, LogOut, User, X } from 'lucide-react';

export default function Dashboard() {
  const { user, logout } = useAuthStore();
  const getTotalItems = useCartStore(state => state.getTotalItems);
  const [activeTab, setActiveTab] = useState('search');
  const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef(null);

  // Close profile panel when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfile(false);
      }
    }
    if (showProfile) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showProfile]);

  const tabs = [
    { id: 'search', label: 'Search & Browse', icon: Search },
    { id: 'prescription', label: 'Prescription Upload', icon: FileText },
    { id: 'alternatives', label: 'Find Alternatives', icon: Pill },
    { id: 'order', label: 'Order & Cart', icon: ShoppingCart },
  ];

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
    }
  };

  return (
    <div className="min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
      {/* Header */}
      <nav className="navbar navbar-expand-lg navbar-dark shadow-sm" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
        <div className="container-fluid">
          <div className="navbar-brand d-flex align-items-center">
            <div className="bg-white rounded-circle p-2 me-3">
              <span className="text-primary fw-bold">M</span>
            </div>
            <div>
              <h5 className="mb-0">MediPort</h5>
              <small className="opacity-75">Smart Medicine Portal</small>
            </div>
          </div>

          <div className="d-flex align-items-center">
            {/* Clickable Welcome User — toggles profile panel */}
            <button
              className="btn btn-link text-white text-decoration-none me-3 p-0 d-flex align-items-center"
              onClick={() => setShowProfile(prev => !prev)}
              style={{ fontWeight: 500 }}
            >
              <User size={18} className="me-1" />
              Welcome, {user?.name || 'Guest'}
            </button>

            <button className="btn btn-outline-light btn-sm me-2">
              <Bell size={16} className="me-1" />
              Notifications
            </button>

            <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
              <LogOut size={16} className="me-1" />
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Profile Slide-in Panel */}
      {showProfile && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            right: 0,
            width: '360px',
            height: '100vh',
            background: '#fff',
            boxShadow: '-4px 0 24px rgba(0,0,0,0.15)',
            zIndex: 1050,
            overflowY: 'auto',
            transition: 'transform 0.3s ease',
          }}
          ref={profileRef}
        >
          <div className="d-flex align-items-center justify-content-between p-3 border-bottom"
            style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <span className="text-white fw-semibold fs-6">
              <User size={18} className="me-2" />
              My Account
            </span>
            <button
              className="btn btn-sm btn-link text-white p-0"
              onClick={() => setShowProfile(false)}
            >
              <X size={20} />
            </button>
          </div>
          <div className="p-3">
            <Profile />
            <Addresses />
          </div>
        </div>
      )}

      {/* Backdrop */}
      {showProfile && (
        <div
          onClick={() => setShowProfile(false)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.3)',
            zIndex: 1049,
          }}
        />
      )}

      <div className="container-fluid py-4">
        {/* Navigation Tabs */}
        <div className="mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-body p-2">
              <ul className="nav nav-pills nav-fill mb-0">
                {tabs.map(tab => {
                  const IconComponent = tab.icon;
                  const itemCount = tab.id === 'order' ? getTotalItems() : 0;

                  return (
                    <li key={tab.id} className="nav-item">
                      <button
                        className={`nav-link position-relative ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                        style={{ borderRadius: '8px', transition: 'all 0.2s ease' }}
                      >
                        <IconComponent size={18} className="me-2" />
                        {tab.label}
                        {itemCount > 0 && (
                          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                            {itemCount}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            {/* Main Content Area */}
            {activeTab === 'search' && (
              <>
                <SearchBar />
                <MedicineShowcase />
              </>
            )}
            {activeTab === 'prescription' && <PrescriptionUpload />}
            {activeTab === 'alternatives' && <AlternativeMedicines />}
            {activeTab === 'order' && <OrderFlow />}

          </div>


        </div>
      </div>

      {/* Floating Cart Button */}
      <FloatingCart onCartClick={() => setActiveTab('order')} />
    </div>
  );
}
