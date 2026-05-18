import User from "../models/User.js";
import Patient from "../models/Patient.js";
import { hashPassword } from "../utils/hashPassword.js";

export const registerPatientByReceptionist = async (data) => {
  const { name, email, password, patientInfo } = data;

  const hashed = await hashPassword(password);

  const user = await User.create({
    name,
    email,
    password: hashed,
    role: "patient",
  });

  const patient = await Patient.create({
    userId: user._id,
    ...patientInfo,
  });

  return { user, patient };
};
