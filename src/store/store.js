import { create } from "zustand";

export const useAppStore = create((set) => ({
  // Query result
  queryResult:
    typeof window !== "undefined"
      ? JSON.parse(sessionStorage.getItem("queryResult")) || null
      : null,
  setQueryResult: (result) => {
    sessionStorage.setItem("queryResult", JSON.stringify(result));
    set({ queryResult: result });
  },

  // Listings
  listings: [],
  setListings: (data) => set({ listings: data }),

  // Current Listing
  currentListing: null,
  setCurrentListing: (listing) => set({ currentListing: listing }),

  // Listing Images
  imageListings: [],
  setImageListings: (images) => set({ imageListings: images }),

  // Check-in/out dates
  checkInOutDates: [],
  setCheckInOutDates: (dates) => set({ checkInOutDates: dates }),

  // Auth modal and user state
  authModal: false,
  setAuthModal: (value) => set({ authModal: value }),

  authMode: "login",
  setAuthMode: (mode) => set({ authMode: mode }),

  userInfo: null,
  setUserInfo: (info) => set({ userInfo: info }),

  isLoggedIn: false,
  setIsLoggedIn: (val) => set({ isLoggedIn: val }),

  bookingDetails: null,
  setBookingDetails: (details) => set({ bookingDetails: details }),

  address1: "",
  setAddress1: (val) => set({ address1: val }),

  address2: "",
  setAddress2: (val) => set({ address2: val }),

  address3: "",
  setAddress3: (val) => set({ address3: val }),

  landMark: "",
  setLandmark: (val) => set({ landMark: val }),

  city: "",
  setCity: (val) => set({ city: val }),

  state: "",
  setState: (val) => set({ state: val }),

  country: "",
  setCountry: (val) => set({ country: val }),

  pinCode: "",
  setPincode: (val) => set({ pinCode: val }),

  // FloorPlan data
  noBathroom: 0,
  setBathroom: (val) => set({ noBathroom: val }),

  noBedRoom: 0,
  setBedRoom: (val) => set({ noBedRoom: val }),

  noGuest: 0,
  setGuest: (val) => set({ noGuest: val }),

  noPets: 0,
  setPets: (val) => set({ noPets: val }),

  amenities: [{}], // or [] if you prefer, but [{}] fits your usage
  setAmenities: (val) => set({ amenities: val }),

  farmName: "", // Add farmName
  setFarmName: (val) => set({ farmName: val }), // Add setter

  farmDescription: "", // Add description
  setFarmDescription: (val) => set({ farmDescription: val }), // Add setter

  farmBookingPrice: "", // Add farm price
  setFarmBookingPrice: (val) => set({ farmBookingPrice: val }), // Add setter

  createNewListing: null,
  setCreateNewListing: (val) => set({ createNewListing: val }),

  /* ================= NEW: WISHLIST ================= */
  wishlist: [],

  setWishlist: (list = []) => set({ wishlist: list }),

  addWishlistItem: (item) =>
    set((state) => ({
      wishlist: [...state.wishlist, item],
    })),

  removeWishlistItem: (farmHouseCode) =>
    set((state) => ({
      wishlist: state.wishlist.filter((i) => i.farmHouseCode !== farmHouseCode),
    })),

  /* ================= NEW: FAVOURITES ================= */
  favourites: [],

  setFavourites: (list = []) => set({ favourites: list }),

  addFavourite: (item) =>
    set((state) => ({
      favourites: [...state.favourites, item],
    })),

  removeFavourite: (farmHouseCode) =>
    set((state) => ({
      favourites: state.favourites.filter(
        (i) => i.farmHouseCode !== farmHouseCode
      ),
    })),
}));


  