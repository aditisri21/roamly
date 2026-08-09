import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

const defaultUsers = [
  {
    name: "Alex Mercer",
    email: "traveler@roamly.com",
    password: "password",
    role: "traveler",
    country: "United States",
    phone: "+1 (555) 019-2834",
    bio: "Exploring the world one mountain peak at a time.",
    preferences: {
      language: "English",
      currency: "USD",
      travelType: "Adventure",
      notifications: {
        email: true,
        booking: true,
        promotional: false
      },
      privacy: {
        visibility: "public",
        dataSharing: true
      }
    }
  },
  {
    name: "Horizon Tours",
    email: "partner@roamly.com",
    password: "password",
    role: "partner",
    country: "Indonesia",
    phone: "+62 812 3456 789",
    bio: "Premium eco-friendly tours and volcano guiding in Southeast Asia.",
    preferences: {
      language: "English",
      currency: "USD",
      notifications: {
        email: true,
        booking: true,
        promotional: true
      }
    }
  },
  {
    name: "Admin Roamly",
    email: "admin@roamly.com",
    password: "password",
    role: "admin",
    country: "Switzerland",
    phone: "+41 44 234 5678",
    bio: "Global system administrator for Roamly Platform.",
    preferences: {
      language: "English",
      currency: "EUR",
      notifications: {
        email: true,
        booking: true,
        promotional: true
      }
    }
  }
];

export const AuthProvider = ({ children }) => {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('roamly_users');
    return saved ? JSON.parse(saved) : defaultUsers;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('roamly_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('roamly_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('roamly_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('roamly_current_user');
    }
  }, [currentUser]);

  const login = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return { success: true, user };
    }
    return { success: false, message: "Invalid email or password" };
  };

  const signup = (name, email, password, country, role = "traveler") => {
    const exists = users.some(u => u.email === email);
    if (exists) {
      return { success: false, message: "Email already registered" };
    }
    const newUser = {
      name,
      email,
      password,
      role,
      country,
      phone: "",
      bio: "",
      preferences: {
        language: "English",
        currency: "USD",
        travelType: "Adventure",
        notifications: {
          email: true,
          booking: true,
          promotional: true
        },
        privacy: {
          visibility: "public",
          dataSharing: true
        }
      }
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateProfile = (updatedFields) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updatedFields };
    setCurrentUser(updatedUser);
    setUsers(prev => prev.map(u => u.email === currentUser.email ? updatedUser : u));
  };

  const updatePreferences = (updatedPrefs) => {
    if (!currentUser) return;
    const updatedUser = {
      ...currentUser,
      preferences: {
        ...currentUser.preferences,
        ...updatedPrefs
      }
    };
    setCurrentUser(updatedUser);
    setUsers(prev => prev.map(u => u.email === currentUser.email ? updatedUser : u));
  };

  const changePassword = (currentPassword, newPassword) => {
    if (!currentUser) return { success: false, message: "Not logged in" };
    if (currentUser.password !== currentPassword) {
      return { success: false, message: "Incorrect current password" };
    }
    const updatedUser = { ...currentUser, password: newPassword };
    setCurrentUser(updatedUser);
    setUsers(prev => prev.map(u => u.email === currentUser.email ? updatedUser : u));
    return { success: true };
  };

  const deleteAccount = () => {
    if (!currentUser) return;
    setUsers(prev => prev.filter(u => u.email !== currentUser.email));
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      isAuthenticated: !!currentUser,
      login,
      signup,
      logout,
      updateProfile,
      updatePreferences,
      changePassword,
      deleteAccount
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
