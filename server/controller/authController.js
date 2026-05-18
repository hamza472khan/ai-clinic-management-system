import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";
import { hashPassword, comparePassword } from "../utils/hasPassword.js";

const isDatabaseError = (error) =>
  error.name?.includes("Mongo") ||
  error.name === "MongooseError" ||
  error.code === 11000 ||
  error.message?.toLowerCase().includes("database") ||
  error.message?.toLowerCase().includes("mongo");

const toAuthUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
});

const allowedRoles = ["admin", "doctor", "receptionist", "patient"];

// REGISTER
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body || {};
    const normalizedEmail = email?.trim().toLowerCase();
    const normalizedRole = allowedRoles.includes(role) ? role : "patient";

    if (!name?.trim() || !normalizedEmail || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: "JWT secret is missing",
      });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        message: "User is already registered. Please login.",
      });
    }

    const hashed = await hashPassword(password);

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashed,
      role: normalizedRole,
    });

    const token = generateToken(user);

    res.status(201).json({
      message: "User created successfully",
      user: toAuthUser(user),
      token,
    });
  } catch (error) {
    console.log("REGISTER ERROR:", error.message);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "User is already registered. Please login.",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: Object.values(error.errors)[0]?.message || "Invalid user data",
      });
    }

    if (isDatabaseError(error)) {
      return res.status(503).json({ message: "Database connection failed" });
    }

    res.status(500).json({ message: "Registration failed" });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    const normalizedEmail = email?.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: "JWT secret is missing",
      });
    }

    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res.status(404).json({
        message: "User is not registered. Please register first.",
      });
    }

    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = generateToken(user);

    res.status(200).json({
      message: "Login successful",
      user: toAuthUser(user),
      token,
    });
  } catch (error) {
    console.log("LOGIN ERROR:", error.message);

    if (isDatabaseError(error)) {
      return res.status(503).json({ message: "Database connection failed" });
    }

    res.status(500).json({ message: "Login failed" });
  }
};
