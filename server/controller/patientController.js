import Patient from "../models/Patient.js";

export const createPatient = async (req, res) => {
  try {
    const { name, email, phone, medicalHistory } = req.body || {};

    if (!name?.trim() || !email?.trim()) {
      return res.status(400).json({
        message: "Patient name and email are required",
      });
    }

    const patient = await Patient.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone?.trim(),
      medicalHistory: medicalHistory?.trim(),
    });

    res.status(201).json({
      message: "Patient created",
      patient,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to create patient" });
  }
};

//get all patients
export const getPatients = async (req, res) => {
  const patients = await Patient.find().sort({ createdAt: -1 });
  res.json(patients);
};

//get single patient
export const getPatientById = async (req, res) => {
  const patient = await Patient.findById(req.params.id).populate("userId");
  res.json(patient);
};

//update patient
export const updatePatient = async (req, res) => {
  const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.json(patient);
};

//delete patient
export const deletePatient = async (req, res) => {
  await Patient.findByIdAndDelete(req.params.id);

  res.json({ message: "Patient deleted" });
};

