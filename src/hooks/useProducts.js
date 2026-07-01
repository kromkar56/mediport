import { useState, useEffect, useCallback } from 'react';
import { productService } from '../services/api';

export const useProducts = (initialSearch = '') => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState(initialSearch);

  const fetchProducts = useCallback(async (searchTerm = '') => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await productService.getProducts(searchTerm);
      setProducts(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch products');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const searchProducts = useCallback((searchTerm) => {
    setSearch(searchTerm);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts(search);
    }, 0);

    return () => clearTimeout(timer);
  }, [fetchProducts, search]);

  return {
    products,
    loading,
    error,
    search,
    searchProducts,
    refetch: () => fetchProducts(search)
  };
};

export const useAlternatives = () => {
  const [alternatives, setAlternatives] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAlternatives = useCallback(async (medicineName) => {
    if (!medicineName) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await productService.getAlternatives(medicineName);
      setAlternatives(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch alternatives');
      setAlternatives([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    alternatives,
    loading,
    error,
    fetchAlternatives,
    clearAlternatives: () => setAlternatives([])
  };
};
