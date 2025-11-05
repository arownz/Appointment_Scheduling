import { supabase } from "./supabase";

// Get all appointments
export const getAllAppointments = async () => {
  const { data, error } = await supabase
    .from("appointments")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching appointments:", error);
    return [];
  }

  return data.map((apt) => ({
    id: apt.id,
    name: apt.name,
    contactNumber: apt.contact_number,
    bookingDateTime: apt.booking_date_time,
    status: apt.status,
    createdAt: apt.created_at,
    updatedAt: apt.updated_at,
  }));
};

export const getAppointmentById = async (id) => {
  const { data, error } = await supabase
    .from("appointments")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching appointment:", error);
    return null;
  }

  return {
    id: data.id,
    name: data.name,
    contactNumber: data.contact_number,
    bookingDateTime: data.booking_date_time,
    status: data.status,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
};

export const createAppointment = async (appointmentData) => {
  const { data, error } = await supabase
    .from("appointments")
    .insert([
      {
        name: appointmentData.name,
        contact_number: appointmentData.contactNumber,
        booking_date_time: appointmentData.bookingDateTime,
        status: "pending",
      },
    ])
    .select()
    .single();

  if (error) {
    console.error("Error creating appointment:", error);
    throw error;
  }

  return {
    id: data.id,
    name: data.name,
    contactNumber: data.contact_number,
    bookingDateTime: data.booking_date_time,
    status: data.status,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
};

// Update appointment
export const updateAppointment = async (id, updatedData) => {
  const updateObj = {
    updated_at: new Date().toISOString(),
  };

  if (updatedData.name) updateObj.name = updatedData.name;
  if (updatedData.contactNumber)
    updateObj.contact_number = updatedData.contactNumber;
  if (updatedData.bookingDateTime)
    updateObj.booking_date_time = updatedData.bookingDateTime;
  if (updatedData.status) updateObj.status = updatedData.status;

  const { data, error } = await supabase
    .from("appointments")
    .update(updateObj)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error("Error updating appointment:", error);
    return null;
  }

  return {
    id: data.id,
    name: data.name,
    contactNumber: data.contact_number,
    bookingDateTime: data.booking_date_time,
    status: data.status,
    createdAt: data.created_at,
    updatedAt: data.updated_at,
  };
};

// Delete appointment
export const deleteAppointment = async (id) => {
  const { error } = await supabase.from("appointments").delete().eq("id", id);

  if (error) {
    console.error("Error deleting appointment:", error);
    return false;
  }

  return true;
};

// Update appointment status
export const updateAppointmentStatus = async (id, status) => {
  return updateAppointment(id, { status });
};
