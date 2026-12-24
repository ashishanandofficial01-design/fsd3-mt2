import { request } from "./event.service.js";

export const getRegistrations = () => request("/registrations");
export const registerStudent = (student) =>
  request("/registrations", { method: "POST", body: JSON.stringify(student) });
