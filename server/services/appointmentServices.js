import Appointment from "../models/Appointment.js";

// RULE 1: prevent overlapping appointments
export const checkDoctorAvailability = async (doctorId, appointmentDate) => {
  const existing = await Appointment.findOne({
    doctorId,
    appointmentDate,
    status: { $ne: "cancelled" },
  });

  if (existing) {
    throw new Error("Doctor already has an appointment at this time");
  }
};

//
export const validateStatusTransition = (current, next) => {
  const allowed = {
    pending: ["confirmed", "cancelled"],
    confirmed: ["completed", "cancelled"],
    completed: [],
    cancelled: [],
  };

  if (!allowed[current].includes(next)) {
    throw new Error(`Invalid status change: ${current} → ${next}`);
  }
};