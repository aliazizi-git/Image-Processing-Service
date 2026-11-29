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

  addImage: (newImage) => {
    set((state) => ({
      Images: [newImage, ...state.images],
    }));
  },
  removedImage: (id) => {
    set((state) => {
      images: state.filter((item) => item._id !== id);
    });
  },
  setSelectedImage: (image) => set({ selectedImage: image }),
  updateSelectedImage:(updatedImage)=>
    set((state)=>({
        selectedImage:updatedImage,
        Images:state.images.map((img)=>
        img._id === updatedImage._id ? updatedImage : img
        )
    })),
  setIsUploading:(isUploading) =>set({isUploading}),
  setIsUploading:(isProcessing) =>set({isProcessing}),
}));

export default useImageStore