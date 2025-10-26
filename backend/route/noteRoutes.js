import express from "express";
import Note from "../models/Note.js";
import { HfInference } from "@huggingface/inference";
import cloudinary from "../config/cloudinary.js";
import upload from "../middleware/upload.js";

const router = express.Router();
const hf = new HfInference();

// 📄 Get all notes
router.get("/", async (req, res) => {
  try {
    const notes = await Note.find().sort({ updatedAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// 📝 Create new note
router.post("/", async (req, res) => {
  try {
    const { title, content } = req.body;
    const note = new Note({ title, content });
    const savedNote = await note.save();
    res.status(201).json(savedNote);
  } catch (error) {
    res.status(400).json({ message: "Failed to create note" });
  }
});

// ✏️ Update note
router.put("/:id", async (req, res) => {
  try {
    const updated = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: "Failed to update note" });
  }
});

// ❌ Delete note
router.delete("/:id", async (req, res) => {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ message: "Note deleted" });
  } catch (error) {
    res.status(400).json({ message: "Failed to delete note" });
  }
});

// 🧠 Generate summary
router.post("/:id/summary", async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });

    console.log("📝 Summarizing...");

    const result = await hf.summarization({
      model: "facebook/bart-large-cnn",
      inputs: note.content,
      accessToken: process.env.HUGGINGFACE_API_KEY,
      parameters: {
        max_length: 130,
        min_length: 30
      }
    });

    const summary = result.summary_text;
    note.summary = summary;
    await note.save();

    res.json({ summary });
  } catch (error) {
    console.error("❌ Error:", error.message);
    res.status(500).json({ 
      message: "Failed to generate summary",
      error: error.message
    });
  }
});

// 📸 Upload image to note
router.post("/:id/image", upload.single('image'), async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });

    if (!req.file) {
      return res.status(400).json({ message: "No image file provided" });
    }

    console.log("📤 Uploading image to Cloudinary...");

    const result = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: 'notes-app' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      uploadStream.end(req.file.buffer);
    });

    note.images.push(result.secure_url);
    await note.save();

    console.log("✅ Image uploaded successfully");
    res.json({ imageUrl: result.secure_url, images: note.images });
  } catch (error) {
    console.error("❌ Image upload error:", error.message);
    res.status(500).json({ 
      message: "Failed to upload image",
      error: error.message
    });
  }
});

// 🗑️ Delete image from note
router.delete("/:id/image", async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });

    const { imageUrl } = req.body;
    
    note.images = note.images.filter(img => img !== imageUrl);
    await note.save();

    const publicId = imageUrl.split('/').slice(-2).join('/').split('.')[0];
    await cloudinary.uploader.destroy(publicId);

    res.json({ message: "Image deleted", images: note.images });
  } catch (error) {
    console.error("❌ Image delete error:", error.message);
    res.status(500).json({ 
      message: "Failed to delete image",
      error: error.message
    });
  }
});

export default router;