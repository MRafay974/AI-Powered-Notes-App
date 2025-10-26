const BASE_URL = "http://localhost:5000/api/notes";

// ✅ Get all notes
export const getAllNotes = async () => {
  try {
    const res = await fetch(BASE_URL);
    return await res.json();
  } catch (error) {
    console.error("Error fetching notes:", error);
    return [];
  }
};

// ✅ Create a new note
export const createNote = async (noteData) => {
  try {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(noteData),
    });
    return await res.json();
  } catch (error) {
    console.error("Error creating note:", error);
  }
};

// ✅ Update a note
export const updateNote = async (id, noteData) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(noteData),
    });
    return await res.json();
  } catch (error) {
    console.error("Error updating note:", error);
  }
};

// ✅ Delete a note
export const deleteNote = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "DELETE",
    });
    return await res.json();
  } catch (error) {
    console.error("Error deleting note:", error);
  }
};

// 🧠 Generate summary
export const generateSummary = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}/summary`, {
      method: "POST",
    });
    return await res.json();
  } catch (error) {
    console.error("Error generating summary:", error);
  }
};

// 📸 Upload image
export const uploadImage = async (id, imageFile) => {
  try {
    const formData = new FormData();
    formData.append('image', imageFile);

    const res = await fetch(`${BASE_URL}/${id}/image`, {
      method: "POST",
      body: formData,
    });
    return await res.json();
  } catch (error) {
    console.error("Error uploading image:", error);
  }
};

// 🗑️ Delete image
export const deleteImage = async (id, imageUrl) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}/image`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageUrl }),
    });
    return await res.json();
  } catch (error) {
    console.error("Error deleting image:", error);
  }
};

// ✍️ Grammar check
export const grammarCheck = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}/grammar-check`, {
      method: "POST",
    });
    return await res.json();
  } catch (error) {
    console.error("Error checking grammar:", error);
    throw error;
  }
};

// 🔧 Auto-correct
export const autoCorrect = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/${id}/auto-correct`, {
      method: "POST",
    });
    return await res.json();
  } catch (error) {
    console.error("Error auto-correcting:", error);
    throw error;
  }
};