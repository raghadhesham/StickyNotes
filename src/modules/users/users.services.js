import { UserModel } from "../../models/user.model.js";
import bcrypt from "bcrypt";
import { hash } from "bcrypt";
import { successResponse } from "../../utils/response/success.response.js";
import { encrypt } from "../../utils/encrypt.js";
import {
  create,
  createOne,
  deleteMany,
  findById,
  findByIdAndDelete,
  findByIdAndUpdate,
  findOne,
} from "../../DB/database.repository.js";
import {
  createTokenPayload,
  decodeToken,
  generateAccessToken,
  verifyToken,
} from "../../utils/token.js";
import { NoteModel } from "../../models/note.model.js";
export const signup = async (req, res) => {
  const { name, email, password, cpassword, phone, age } = req.body;
  const encryptedPhone = encrypt(phone);
  const emailexists = await UserModel.findOne({ email });
  if (emailexists) {
    return res.status(409).json({ message: "email already exists" });
  }
  const hashed = await hash(password, 12);
  const hashed2 = await hash(cpassword, 12);
  if (cpassword !== password) {
    throw new Error("passwords don't match");
  }
  const user = await createOne({
    model: UserModel,
    data: {
      name,
      email,
      password: hashed,
      cpassword: hashed2,
      phone: encryptedPhone,
      age,
    },
  });
  return successResponse({ res, status: 201, message: "user created" });
};

export const validateUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await findOne({
    model: UserModel,
    filter: { email },
    select: "+password",
    options: { lean: true },
  });
  if (!user) {
    throw new Error("invalid login credentials");
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error("invalid login credentials");
  }
  return user;
};

export const login = async (req, res) => {
  // console.log("LOGIN res.status:", typeof res?.status);

  const user = await validateUser(req);
  const payload = createTokenPayload(user);
  const access_token = generateAccessToken(payload);
  // console.log("user:", user._id);
  // console.log("token:", token);
  console.log(req.headers.authorization);
  const verified = verifyToken(access_token);
  console.log({ verified });
  return successResponse({
    res,
    message: "welcome to our app",
    data: {
      access_token,
    },
  });
};

export const updateUser = async (req, res) => {
  try {
    // console.log(req.headers);
    await decodeToken({ token: req.headers.authorization });
    console.log(req.headers.authorization);
    const userId = req.userId;
    const updateData = { ...req.body };

    if (updateData.password) {
      throw new Error("password cannot be updated");
    }

    if (updateData.email) {
      const emailExists = await findOne({
        model: UserModel,
        filter: {
          email: updateData.email,
          _id: { $ne: userId },
        },
      });

      if (emailExists) {
        throw new Error("Email already exists");
      }
    }

    const updatedUser = await findByIdAndUpdate({
      model: UserModel,
      id: userId,
      update: updateData,
      select: "-password",
      options: { new: true, runValidators: true },
    });
    if (!updatedUser) {
      throw new Error("user not found");
    }
    return successResponse({
      res,
      message: "user updated",
      status: 202,
      data: { updatedUser },
    });
  } catch (error) {
    throw new Error(error.message);
  }
};
export const deleteUser = async (req, res) => {
  try {
    const userId = req.userId; // From auth middleware

    // First, delete all notes belonging to this user
    await deleteMany({
      model: NoteModel,
      filter: { userId },
    });

    // Then delete the user
    const user = await findByIdAndDelete({
      model: UserModel,
      id: userId,
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return successResponse({
      res,
      message: "User deleted",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Delete failed",
      error: error.message,
    });
  }
};
export const getUser = async (req, res) => {
  try {
    const userId = req.userId; // ✅ From token (via auth middleware)
    console.log("userId from token:", userId);
    console.log("userId type:", typeof userId);
    const user = await findById({
      model: UserModel,
      id: userId,
      select: "-password",
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return successResponse({
      res,
      message: "User retrieved successfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Fetch failed",
      error: error.message,
    });
  }
};
