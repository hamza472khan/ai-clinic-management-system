import Appointment from "../models/Appointment.js";
import {
  checkDoctorAvailability,
  validateStatusTransition,
} from "../services/appointmentServices.js";

import { getPatientHistory } from "../services/patientServices.js";

export const getPatientAppointments = async (req, res) => {
  const data = await getPatientHistory(req.params.patientId);

  res.json(data);
};

export const createAppointment = async (req, res) => {
  try {
    const { patientId, doctorId, appointmentDate, symptoms, notes, status } =
      req.body || {};

    if (!patientId || !doctorId || !appointmentDate) {
      return res.status(400).json({
        message: "Patient, doctor ID, and appointment date are required",
      });
    }

    const appointment = await Appointment.create({
      patientId,
      doctorId,
      appointmentDate,
      symptoms,
      notes,
      status: status || "pending",
    });

    res.status(201).json({
      message: "Appointment created",
      appointment,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to create appointment" });
  }
};
//get all appointments
export const getAppointments = async (req, res) => {
  const appointments = await Appointment.find()
    .populate("patientId")
    .populate("doctorId");

  res.json(appointments);
};

//get single appointment

export const getAppointmentById = async (req, res) => {
  const appointment = await Appointment.findById(req.params.id)
    .populate("patientId")
    .populate("doctorId");

  res.json(appointment);
};

//upload statement
export const updateAppointmentStatus = async (req, res) => {
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ message: "Status is required" });
  }

  const appointment = await Appointment.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true },
  );

  res.json({
    message: "Status updated",
    appointment,
  });
};

//delete appointment

export const deleteAppointment = async (req, res) => {
  await Appointment.findByIdAndDelete(req.params.id);

  res.json({ message: "Appointment deleted" });
};

//

export const getDoctorSchedule = async (req, res) => {
  const { doctorId } = req.params;

  const appointments = await Appointment.find({ doctorId })
    .populate("patientId")
    .sort({ appointmentDate: 1 });

  res.json(appointments);
};
