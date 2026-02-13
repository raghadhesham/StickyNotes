import {Router} from "express";
import {
  createNote,
  updateNote,
  replaceNote,
  updateAllNotesTitles,
  deleteNote,
  getPaginatedNotes,
  getNoteById,
  getNoteByContent,
  getNotesWithUser,
  getNotesAggregate,
  deleteAllNotes,
} from "../notes/notes.services.js";
import { authenticate } from "../auth/auth.services.js";

export const noteRouter = Router();

// All note routes require authentication
noteRouter.use(authenticate);

// Create a single note
noteRouter.post("/", createNote);

// Update all notes' titles
noteRouter.patch("/all", updateAllNotesTitles);

// Get paginated and sorted notes
noteRouter.get("/paginate-sort", getPaginatedNotes);

// Get note by content
noteRouter.get("/note-by-content", getNoteByContent);

// Get notes with user info
noteRouter.get("/note-with-user", getNotesWithUser);

// Get notes using aggregation
noteRouter.get("/aggregate", getNotesAggregate);

// Update a single note
noteRouter.patch("/:noteId", updateNote);

// Replace entire note
noteRouter.put("/replace/:noteId", replaceNote);

// Delete a single note
noteRouter.delete("/:noteId", deleteNote);

// Get note by ID
noteRouter.get("/:id", getNoteById);

// Delete all notes
noteRouter.delete("/", deleteAllNotes);

export default noteRouter;