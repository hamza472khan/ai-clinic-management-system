import mongoose from "mongoose";

const receptionistSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    shift: {
      type: String, // morning / evening
    },
  },
  { timestamps: true },
);

export default mongoose.model("Receptionist", receptionistSchema);
