import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { currentUser } = useAuth();
  const [wishlist, setWishlist] = useState([]);

  // Load wishlist for current logged-in user
  useEffect(() => {
    if (currentUser) {
      const saved = localStorage.getItem(`roamly_wishlist_${currentUser.email}`);
      setWishlist(saved ? JSON.parse(saved) : []);
    } else {
      // For anonymous users or when logging out
      setWishlist([]);
    }
  }, [currentUser]);

  // Save wishlist on changes
  const saveWishlist = (newWishlist) => {
    setWishlist(newWishlist);
    if (currentUser) {
      localStorage.setItem(`roamly_wishlist_${currentUser.email}`, JSON.stringify(newWishlist));
    }
  };

  const toggleWishlist = (tripId) => {
    if (!currentUser) {
      // Trigger a redirect alert or just add to anonymous list
      alert("Please login to save trips to your wishlist.");
      return;
    }
    const exists = wishlist.includes(tripId);
    let updated;
    if (exists) {
      updated = wishlist.filter(id => id !== tripId);
    } else {
      updated = [...wishlist, tripId];
    }
    saveWishlist(updated);
  };

  const isInWishlist = (tripId) => {
    return wishlist.includes(tripId);
  };

  const removeFromWishlist = (tripId) => {
    if (currentUser) {
      const updated = wishlist.filter(id => id !== tripId);
      saveWishlist(updated);
    }
  };

  return (
    <WishlistContext.Provider value={{
      wishlist,
      toggleWishlist,
      removeFromWishlist,
      isInWishlist
    }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);
