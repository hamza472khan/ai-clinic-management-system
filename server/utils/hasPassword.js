import bcrypt from "bcryptjs";

export const hashPassword = async (password) => {
  const bcrypt = await import("bcryptjs");
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

export const comparePassword = async (password, hashedPassword) => {
  const bcrypt = await import("bcryptjs");
  return await bcrypt.compare(password, hashedPassword);
};

