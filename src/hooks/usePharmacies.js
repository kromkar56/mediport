import { useState, useEffect, useCallback } from 'react';
import { pharmacyService } from '../services/api';

export const usePharmacies = () => {
  const [pharmacies, setPharmacies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  const getCurrentLocation = useCallback(() => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(location);
          resolve(location);
        },
        (error) => {
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        }
      );
    });
  }, []);

  const fetchNearbyPharmacies = useCallback(async (lat, lng) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await pharmacyService.getNearbyPharmacies(lat, lng);
      setPharmacies(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch nearby pharmacies');
      setPharmacies([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadNearbyPharmacies = useCallback(async () => {
    try {
      let location = userLocation;
      
      if (!location) {
        location = await getCurrentLocation();
      }
      
      await fetchNearbyPharmacies(location.lat, location.lng);
    } catch (err) {
      // Fallback to default location (Bangalore)
      console.warn('Could not get user location, using default:', err.message);
      await fetchNearbyPharmacies(12.9716, 77.5946);
    }
  }, [userLocation, getCurrentLocation, fetchNearbyPharmacies]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadNearbyPharmacies();
    }, 0);

    return () => clearTimeout(timer);
  }, [loadNearbyPharmacies]);

  return {
    pharmacies,
    loading,
    error,
    userLocation,
    refetch: loadNearbyPharmacies,
    fetchNearbyPharmacies
  };
};
