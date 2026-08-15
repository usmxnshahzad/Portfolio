import { create } from 'zustand'

export const usePortfolioStore = create((set) => ({
  mobileMenuOpen: false,
  activeProjectFilter: 'All',
  activeSection: 'home',
  setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
  setActiveProjectFilter: (activeProjectFilter) => set({ activeProjectFilter }),
  setActiveSection: (activeSection) => set({ activeSection }),
}))
