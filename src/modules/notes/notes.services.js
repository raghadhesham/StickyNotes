import { NoteModel } from "../../models/note.model.js";
import { successResponse } from "../../utils/response/success.response.js";
import {
  createOne,
  findById,
  findByIdAndUpdate,
  findByIdAndDelete,
  updateMany,
  deleteMany,
  find,
  findOne,
} from "../../DB/database.repository.js";
import mongoose from "mongoose";
import { findByIdAndReplace } from "../../DB/database.repository.js";

export const createNote = async (req, res) => {
  try {
    const userId = req.userId; // From auth middleware
    const { title, content } = req.body;

    const note = await createOne({
      model: NoteModel,
      data: {
        title,
        content,
        userId,
      },
    });

    return successResponse({
      res,
      status: 201,
      message: "Note created",
      data: { note },
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to create note",
      error: error.message,
    });
  }
};
export const updateNote = async (req, res) => {
  try {
    const userId = req.userId;
    const { noteId } = req.params;
    const updateData = { ...req.body };

    // Check if note exists and belongs to user
    const note = await findById({
      model: NoteModel,
      id: noteId,
    });

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (note.userId.toString() !== userId) {
      return res.status(403).json({ message: "You are not the owner" });
    }

    // Update the note
    const updatedNote = await findByIdAndUpdate({
      model: NoteModel,
      id: noteId,
      update: updateData,
      options: { new: true, runValidators: true },
    });

    return successResponse({
      res,
      message: "updated",
      data: { note: updatedNote },
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to update note",
      error: error.message,
    });
  }
};

export const replaceNote = async (req, res) => {
  try {
    const userId = req.userId;
    const { noteId } = req.params;
    const { title, content } = req.body;

    // Check if note exists and belongs to user
    const note = await findById({
      model: NoteModel,
      id: noteId,
    });

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (note.userId.toString() !== userId) {
      return res.status(403).json({ message: "You are not the owner" });
    }

    // Replace entire document
    const replacedNote = await findByIdAndReplace({
      model: NoteModel,
      id: noteId,
      data: { title, content, userId },
    });

    return successResponse({
      res,
      message: "updated",
      data: { note: replacedNote },
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to replace note",
      error: error.message,
    });
  }
};

export const updateAllNotesTitles = async (req, res) => {
  try {
    const userId = req.userId;
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const result = await updateMany({
      model: NoteModel,
      filter: { userId },
      update: { title },
      options: { runValidators: true },
    });

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "No note found" });
    }

    return successResponse({
      res,
      message: "All notes updated",
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to update notes",
      error: error.message,
    });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const userId = req.userId;
    const { noteId } = req.params;

    // Check if note exists and belongs to user
    const note = await findById({
      model: NoteModel,
      id: noteId,
    });

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (note.userId.toString() !== userId) {
      return res.status(403).json({ message: "You are not the owner" });
    }

    // Delete the note
    const deletedNote = await findByIdAndDelete({
      model: NoteModel,
      id: noteId,
    });

    return successResponse({
      res,
      message: "deleted",
      data: { note: deletedNote },
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to delete note",
      error: error.message,
    });
  }
};

export const getPaginatedNotes = async (req, res) => {
  try {
    const userId = req.userId;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const notes = await find({
      model: NoteModel,
      filter: { userId },
      options: {
        sort: { createdAt: -1 },
        skip,
        limit,
      },
    });

    return successResponse({
      res,
      message: "Notes retrieved successfully",
      data: { notes, page, limit },
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to retrieve notes",
      error: error.message,
    });
  }
};

export const getNoteById = async (req, res) => {
  try {
    const userId = req.userId;
    const { id } = req.params;

    const note = await findById({
      model: NoteModel,
      id,
    });

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (note.userId.toString() !== userId) {
      return res.status(403).json({ message: "You are not the owner" });
    }

    return successResponse({
      res,
      message: "Note retrieved successfully",
      data: { note },
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to retrieve note",
      error: error.message,
    });
  }
};

export const getNoteByContent = async (req, res) => {
  try {
    const userId = req.userId;
    const { content } = req.query;

    if (!content) {
      return res
        .status(400)
        .json({ message: "Content query parameter is required" });
    }

    const note = await findOne({
      model: NoteModel,
      filter: { userId, content },
    });

    if (!note) {
      return res.status(404).json({ message: "No note found" });
    }

    return successResponse({
      res,
      message: "Note retrieved successfully",
      data: { note },
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to retrieve note",
      error: error.message,
    });
  }
};

export const getNotesWithUser = async (req, res) => {
  try {
    const userId = req.userId;

    const notes = await find({
      model: NoteModel,
      filter: { userId },
      select: "title userId createdAt",
      populate: { path: "userId", select: "email" },
    });

    return successResponse({
      res,
      message: "Notes retrieved successfully",
      data: { notes },
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to retrieve notes",
      error: error.message,
    });
  }
};

export const getNotesAggregate = async (req, res) => {
  try {
    const userId = req.userId;
    const { title } = req.query;

    // Build match stage
    const matchStage = { userId: new mongoose.Types.ObjectId(userId) };
    if (title) {
      // Escape special regex characters
      const escapedTitle = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      matchStage.title = { $regex: escapedTitle, $options: "i" };
    }

    const notes = await NoteModel.aggregate([
      {
        $match: matchStage,
      },
      {
        $lookup: {
          from: "NotesUsers", // MongoDB collection name (lowercase plural)
          localField: "userId",
          foreignField: "_id",
          as: "user",
        },
      },
      {
        $unwind: "$user",
      },
      {
        $project: {
          title: 1,
          content: 1,
          createdAt: 1,
          updatedAt: 1,
          userId: 1,
          "user.name": 1,
          "user.email": 1,
        },
      },
    ]);

    return successResponse({
      res,
      message: "Notes retrieved successfully",
      data: { notes },
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to retrieve notes",
      error: error.message,
    });
  }
};

export const deleteAllNotes = async (req, res) => {
  try {
    const userId = req.userId;

    const result = await deleteMany({
      model: NoteModel,
      filter: { userId },
    });

    return successResponse({
      res,
      message: "Deleted",
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to delete notes",
      error: error.message,
    });
  }
};
