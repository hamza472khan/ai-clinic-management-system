import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    age: Number,
    gender: String,

    bloodGroup: String,

    address: String,

    emergencyContact: String,

    medicalHistory: String,
  },
  { timestamps: true },
);

export default mongoose.model("Patient", patientSchema);
