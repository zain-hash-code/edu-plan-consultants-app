import { create } from 'zustand'

interface UiState {
  isEnquiryPopupOpen: boolean
  enquiryPopupCountry: string
  enquiryPopupUniversity: string
  openEnquiryPopup: (country?: string, university?: string) => void
  closeEnquiryPopup: () => void

  isMobileMenuOpen: boolean
  toggleMobileMenu: () => void
  closeMobileMenu: () => void
}

export const useUiStore = create<UiState>((set) => ({
  isEnquiryPopupOpen: false,
  enquiryPopupCountry: '',
  enquiryPopupUniversity: '',

  openEnquiryPopup: (country = '', university = '') =>
    set({ isEnquiryPopupOpen: true, enquiryPopupCountry: country, enquiryPopupUniversity: university }),

  closeEnquiryPopup: () =>
    set({ isEnquiryPopupOpen: false, enquiryPopupCountry: '', enquiryPopupUniversity: '' }),

  isMobileMenuOpen: false,
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
}))
