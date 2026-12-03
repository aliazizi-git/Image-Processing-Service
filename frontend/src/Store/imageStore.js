import { create } from "zustand";

const useImageStore = create((set) => ({
  images: [],
  selectedImage: null,
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  },
  searchQuery: "",
  isUploading: false,
  isProcessing: false,

  setImages: (images) => set({ images }),
  setPagination: (pagination) => set({ pagination }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),

  addImage: (newImage) =>
    set((state) => ({
      images: [newImage, ...state.images],
      pagination: {
        ...state.pagination,
        total: state.pagination.total + 1,
      },
    })),

  removedImage: (id) =>
    set((state) => ({
      images: state.images.filter((item) => item._id !== id),
      pagination: {
        ...state.pagination,
        total: Math.max(0, state.pagination.total - 1),
      },
    })),

  setSelectedImage: (image) => set({ selectedImage: image }),

  updateSelectedImage: (updatedImage) =>
    set((state) => ({
      selectedImage: updatedImage,
      images: state.images.map((img) =>
        img._id === updatedImage._id ? updatedImage : img
      ),
    })),

  setIsUploading: (isUploading) => set({ isUploading }),
  setIsProcessing: (isProcessing) => set({ isProcessing }),
}));

export default useImageStore;
