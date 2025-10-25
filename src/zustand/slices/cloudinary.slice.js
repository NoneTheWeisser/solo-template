const useStore = create((set) => ({
  uploadedFiles: [],
  addUploadedFile: (file) => set((state) => ({
    uploadedFiles: [...state.uploadedFiles, file]
  })),
}));
