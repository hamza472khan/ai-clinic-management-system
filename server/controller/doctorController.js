import Doctor from "../models/Doctor.js";

export const createDoctor = async (req, res) => {
  const doctor = await Doctor.create(req.body);

  res.status(201).json({
    message: "Doctor created",
    doctor,
  });
};

//get doctors
export const getDoctors = async (req, res) => {
  const doctors = await Doctor.find().populate("userId");
  res.json(doctors);
};

//update doctor
export const updateDoctor = async (req, res) => {
  const doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.json(doctor);
};

//delete doctor
export const deleteDoctor = async (req, res) => {
  await Doctor.findByIdAndDelete(req.params.id);
  res.json({ message: "Doctor deleted" });
};

