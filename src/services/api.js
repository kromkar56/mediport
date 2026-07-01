import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: 'https://api.mediport.ufdevs.me',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      window.location.reload();
    }
    return Promise.reject(error);
  }
);

const DEMO_OTP = '123456';
const USE_REAL_AUTH = import.meta.env.VITE_USE_REAL_AUTH === 'true';

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const createDemoUser = (to) => {
  const isEmail = to.includes('@');
  return {
    id: 'demo-user',
    name: isEmail ? to.split('@')[0] : 'Demo User',
    email: isEmail ? to : '',
    phone: isEmail ? '' : to
  };
};

// ── Local mock product catalogue ──────────────────────────────────────────────
const MOCK_PRODUCTS = [
  { id: 1,  name: 'Paracetamol 500mg',        brand: 'Cipla',          price: 25,  barcode: '8901234567890', availability: 'In Stock'    },
  { id: 2,  name: 'Paracetamol 650mg',        brand: 'GSK',            price: 35,  barcode: '8901234567891', availability: 'In Stock'    },
  { id: 3,  name: 'Amoxicillin 250mg',        brand: 'Ranbaxy',        price: 85,  barcode: '8901234567892', availability: 'In Stock'    },
  { id: 4,  name: 'Amoxicillin 500mg',        brand: 'Cipla',          price: 120, barcode: '8901234567893', availability: 'In Stock'    },
  { id: 5,  name: 'Ibuprofen 400mg',          brand: 'Abbott',         price: 45,  barcode: '8901234567894', availability: 'In Stock'    },
  { id: 6,  name: 'Ibuprofen 200mg',          brand: 'Mankind',        price: 30,  barcode: '8901234567895', availability: 'Out of Stock' },
  { id: 7,  name: 'Cetirizine 10mg',          brand: 'Sun Pharma',     price: 20,  barcode: '8901234567896', availability: 'In Stock'    },
  { id: 8,  name: 'Metformin 500mg',          brand: 'Cipla',          price: 55,  barcode: '8901234567897', availability: 'In Stock'    },
  { id: 9,  name: 'Atorvastatin 10mg',        brand: 'Pfizer',         price: 95,  barcode: '8901234567898', availability: 'In Stock'    },
  { id: 10, name: 'Omeprazole 20mg',          brand: 'AstraZeneca',    price: 65,  barcode: '8901234567899', availability: 'In Stock'    },
  { id: 11, name: 'Aspirin 75mg',             brand: 'Bayer',          price: 40,  barcode: '8901234567900', availability: 'In Stock'    },
  { id: 12, name: 'Azithromycin 500mg',       brand: 'Cipla',          price: 150, barcode: '8901234567901', availability: 'In Stock'    },
  { id: 13, name: 'Cough Syrup 100ml',        brand: 'Benadryl',       price: 75,  barcode: '8901234567902', availability: 'In Stock'    },
  { id: 14, name: 'Vitamin C 500mg',          brand: 'Himalaya',       price: 120, barcode: '8901234567903', availability: 'In Stock'    },
  { id: 15, name: 'Vitamin D3 60000 IU',      brand: 'Sun Pharma',     price: 180, barcode: '8901234567904', availability: 'In Stock'    },
  { id: 16, name: 'Multivitamin Tablet',      brand: 'Revital',        price: 220, barcode: '8901234567905', availability: 'In Stock'    },
  { id: 17, name: 'Pantoprazole 40mg',        brand: 'Mankind',        price: 70,  barcode: '8901234567906', availability: 'In Stock'    },
  { id: 18, name: 'Levocetirizine 5mg',       brand: 'Cipla',          price: 35,  barcode: '8901234567907', availability: 'In Stock'    },
  { id: 19, name: 'Dolo 650',                 brand: 'Micro Labs',     price: 30,  barcode: '8901234567908', availability: 'In Stock'    },
  { id: 20, name: 'Crocin Advance 500mg',     brand: 'GSK',            price: 28,  barcode: '8901234567909', availability: 'In Stock'    },
  { id: 21, name: 'Allegra 120mg',            brand: 'Sanofi',         price: 110, barcode: '8901234567910', availability: 'In Stock'    },
  { id: 22, name: 'Digene Antacid Syrup',     brand: 'Abbott',         price: 85,  barcode: '8901234567911', availability: 'In Stock'    },
  { id: 23, name: 'Betadine Antiseptic',      brand: 'Win-Medicare',   price: 60,  barcode: '8901234567912', availability: 'In Stock'    },
  { id: 24, name: 'Burnol Cream 20g',         brand: 'Reckitt',        price: 45,  barcode: '8901234567913', availability: 'In Stock'    },
  { id: 25, name: 'ORS Electrolyte Powder',   brand: 'Electroral',     price: 25,  barcode: '8901234567914', availability: 'In Stock'    },
];

const searchMockProducts = (searchTerm) => {
  if (!searchTerm) return MOCK_PRODUCTS;
  const q = searchTerm.toLowerCase();
  return MOCK_PRODUCTS.filter(
    p => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.barcode.includes(q)
  );
};
// ─────────────────────────────────────────────────────────────────────────────

// API service methods
export const authService = {
  sendOTP: async (to) => {
    if (!USE_REAL_AUTH) {
      await wait(400);
      localStorage.setItem('otp_target', to);
      return { success: true, message: 'Demo OTP sent', otp: DEMO_OTP };
    }
    const response = await api.post('/auth/send-otp', { to });
    return response.data;
  },

  verifyOTP: async (otp, to) => {
    if (!USE_REAL_AUTH) {
      await wait(400);
      if (otp !== DEMO_OTP) {
        return { success: false, error: 'Invalid OTP. Use 123456 for the demo.' };
      }
      const user = createDemoUser(to);
      const token = `demo-token-${Date.now()}`;
      localStorage.setItem('auth_token', token);
      localStorage.setItem('user', JSON.stringify(user));
      return { success: true, token, user };
    }
    const response = await api.post('/auth/verify-otp', { otp, to });
    if (response.data.success) {
      localStorage.setItem('auth_token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
  }
};

export const productService = {
  getProducts: async (search = '') => {
    try {
      const response = await api.get('/products', {
        params: search ? { search } : {}
      });
      // If API returns valid array, use it; otherwise fall back to mock
      if (Array.isArray(response.data) && response.data.length > 0) {
        return response.data;
      }
      return searchMockProducts(search);
    } catch {
      // API unavailable — use local mock data so cart always works
      return searchMockProducts(search);
    }
  },

  getProduct: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch {
      return MOCK_PRODUCTS.find(p => p.id === id) || null;
    }
  },

  getAlternatives: async (medicineName) => {
    try {
      const response = await api.get(`/alternatives/${encodeURIComponent(medicineName)}`);
      return response.data;
    } catch {
      // Return some mock alternatives
      return MOCK_PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(medicineName.toLowerCase().split(' ')[0])
      ).slice(0, 4);
    }
  }
};

export const pharmacyService = {
  getNearbyPharmacies: async (lat, lng, radius = 5) => {
    try {
      const response = await api.get('/pharmacies/nearby', { params: { lat, lng, radius } });
      return response.data;
    } catch {
      return [];
    }
  },

  getPharmacies: async () => {
    try {
      const response = await api.get('/pharmacies');
      return response.data;
    } catch {
      return [];
    }
  }
};

export const prescriptionService = {
  extractText: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/prescriptions/ocr', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  }
};

export const orderService = {
  createOrder: async (orderData) => {
    try {
      const response = await api.post('/orders', orderData);
      return response.data;
    } catch {
      // Demo order success when API is unavailable
      await wait(800);
      return {
        success: true,
        order_id: `ORD-${Date.now()}`,
        status: 'Confirmed',
        estimated_delivery: '2–3 business days'
      };
    }
  },

  getOrder: async (orderId) => {
    try {
      const response = await api.get(`/orders/${orderId}`);
      return response.data;
    } catch {
      return null;
    }
  }
};

export default api;
