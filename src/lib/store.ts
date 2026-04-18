import { create } from "zustand";

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: string;
}

interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;

  // Navigation
  activeSection: string;
  setActiveSection: (section: string) => void;

  // Auth Modal
  showAuthModal: boolean;
  authModalTab: "login" | "register";
  setShowAuthModal: (show: boolean) => void;
  setAuthModalTab: (tab: "login" | "register") => void;
  openLogin: () => void;
  openRegister: () => void;
  closeAuthModal: () => void;

  // Mobile Menu
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;

  // Gallery
  lightboxImage: string | null;
  lightboxTitle: string | null;
  setLightboxImage: (image: string | null, title?: string | null) => void;
  galleryFilter: string;
  setGalleryFilter: (filter: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Auth
  user: null,
  isAuthenticated: false,
  isLoading: false,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
  setLoading: (isLoading) => set({ isLoading }),

  // Navigation
  activeSection: "home",
  setActiveSection: (activeSection) => set({ activeSection }),

  // Auth Modal
  showAuthModal: false,
  authModalTab: "login",
  setShowAuthModal: (showAuthModal) => set({ showAuthModal }),
  setAuthModalTab: (authModalTab) => set({ authModalTab }),
  openLogin: () => set({ showAuthModal: true, authModalTab: "login" }),
  openRegister: () => set({ showAuthModal: true, authModalTab: "register" }),
  closeAuthModal: () => set({ showAuthModal: false }),

  // Mobile Menu
  mobileMenuOpen: false,
  setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),

  // Gallery
  lightboxImage: null,
  lightboxTitle: null,
  setLightboxImage: (lightboxImage, lightboxTitle = null) =>
    set({ lightboxImage, lightboxTitle }),
  galleryFilter: "all",
  setGalleryFilter: (galleryFilter) => set({ galleryFilter }),
}));
