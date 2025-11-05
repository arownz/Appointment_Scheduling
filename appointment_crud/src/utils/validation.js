// Validation utility functions

// Validate name - cannot be blank
export const validateName = (name) => {
  if (!name || name.trim() === '') {
    return { isValid: false, error: 'Name is required' };
  }
  if (name.trim().length < 2) {
    return { isValid: false, error: 'Name must be at least 2 characters' };
  }
  return { isValid: true, error: '' };
};

// Validate contact number - must be digits only and proper length
export const validateContactNumber = (contactNumber) => {
  if (!contactNumber || contactNumber.trim() === '') {
    return { isValid: false, error: 'Contact number is required' };
  }
  
  // Remove spaces and dashes for validation
  const cleanNumber = contactNumber.replace(/[\s-]/g, '');
  
  // Check if it's only digits
  if (!/^\d+$/.test(cleanNumber)) {
    return { isValid: false, error: 'Contact number must contain only digits' };
  }
  
  // Check length (8-15 digits is reasonable for phone numbers)
  if (cleanNumber.length < 8 || cleanNumber.length > 15) {
    return { isValid: false, error: 'Contact number must be between 8-15 digits' };
  }
  
  return { isValid: true, error: '' };
};

// Validate booking date - must be at least 2 days from now
export const validateBookingDate = (dateTime) => {
  if (!dateTime || dateTime.trim() === '') {
    return { isValid: false, error: 'Booking date and time is required' };
  }
  
  const selectedDate = new Date(dateTime);
  const today = new Date();
  
  // Check if date is valid
  if (isNaN(selectedDate.getTime())) {
    return { isValid: false, error: 'Invalid date format' };
  }
  
  // Reset hours for date comparison
  const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const selectedDateOnly = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
  
  // Calculate difference in days
  const diffTime = selectedDateOnly - todayDate;
  const diffDays = diffTime / (1000 * 60 * 60 * 24);
  
  // Must be at least 2 days from today
  if (diffDays < 2) {
    return { isValid: false, error: 'Booking must be at least 2 days from today' };
  }
  
  return { isValid: true, error: '' };
};

// Get minimum date for date input (2 days from now)
export const getMinimumDate = () => {
  const date = new Date();
  date.setDate(date.getDate() + 2);
  return date.toISOString().slice(0, 16); // Format for datetime-local input
};

// Validate all form fields
export const validateAppointmentForm = (formData) => {
  const errors = {};
  
  const nameValidation = validateName(formData.name);
  if (!nameValidation.isValid) {
    errors.name = nameValidation.error;
  }
  
  const contactValidation = validateContactNumber(formData.contactNumber);
  if (!contactValidation.isValid) {
    errors.contactNumber = contactValidation.error;
  }
  
  const dateValidation = validateBookingDate(formData.bookingDateTime);
  if (!dateValidation.isValid) {
    errors.bookingDateTime = dateValidation.error;
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
