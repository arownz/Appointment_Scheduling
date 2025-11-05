// LocalStorage Database Utility for Appointments
const STORAGE_KEY = 'appointments_db';

// Initialize database if it doesn't exist
const initDB = () => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
  }
};

// Get all appointments
export const getAllAppointments = () => {
  initDB();
  const data = localStorage.getItem(STORAGE_KEY);
  return JSON.parse(data);
};

// Get appointment by ID
export const getAppointmentById = (id) => {
  const appointments = getAllAppointments();
  return appointments.find(apt => apt.id === id);
};

// Create new appointment
export const createAppointment = (appointmentData) => {
  const appointments = getAllAppointments();
  const newAppointment = {
    id: Date.now().toString(),
    ...appointmentData,
    status: 'pending', // Default status
    createdAt: new Date().toISOString()
  };
  appointments.push(newAppointment);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
  return newAppointment;
};

// Update appointment
export const updateAppointment = (id, updatedData) => {
  const appointments = getAllAppointments();
  const index = appointments.findIndex(apt => apt.id === id);
  
  if (index !== -1) {
    appointments[index] = {
      ...appointments[index],
      ...updatedData,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
    return appointments[index];
  }
  return null;
};

// Delete appointment
export const deleteAppointment = (id) => {
  const appointments = getAllAppointments();
  const filteredAppointments = appointments.filter(apt => apt.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredAppointments));
  return true;
};

// Update appointment status
export const updateAppointmentStatus = (id, status) => {
  return updateAppointment(id, { status });
};
