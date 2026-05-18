import Appointment from "../models/Appointment.js";

export const getPatientHistory = async (patientId) => {
  const appointments = await Appointment.find({ patientId })
    .populate("doctorId")
    .sort({ appointmentDate: -1 });

  return appointments;
};
