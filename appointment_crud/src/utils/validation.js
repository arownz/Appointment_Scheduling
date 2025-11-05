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
  
  const cleanNumber = contactNumber.replace(/[\s-]/g, '');
  
  if (!/^\d+$/.test(cleanNumber)) {
    return { isValid: false, error: 'Contact number must contain only digits' };
  }
  
  if (cleanNumber.length < 8) {
    return {
      isValid: false,
      error: "Contact number must be at least 8 digits",
    };
  }

  if (cleanNumber.length > 15) {
    return { isValid: false, error: "Contact number cannot exceed 15 digits" };
  }

  if (/^(\d)\1+$/.test(cleanNumber)) {
    return {
      isValid: false,
      error: "Contact number cannot be all the same digit",
    };
  }

  const isSequential = cleanNumber.split("").every((digit, index, arr) => {
    if (index === 0) return true;
    return (
      parseInt(digit) === parseInt(arr[index - 1]) + 1 ||
      parseInt(digit) === parseInt(arr[index - 1]) - 1
    );
  });

  if (isSequential && cleanNumber.length > 6) {
    return {
      isValid: false,
      error: "Contact number cannot be a sequential pattern",
    };
  }
  
  return { isValid: true, error: '' };
};

export const validateBookingDate = (dateTime) => {
  if (!dateTime || dateTime.trim() === '') {
    return { isValid: false, error: 'Booking date and time is required' };
  }
  
  const selectedDate = new Date(dateTime);
  const today = new Date();
  
  if (isNaN(selectedDate.getTime())) {
    return { isValid: false, error: 'Invalid date format' };
  }
  
  const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const selectedDateOnly = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
  
  const diffTime = selectedDateOnly - todayDate;
  const diffDays = diffTime / (1000 * 60 * 60 * 24);
  
  if (diffDays < 2) {
    return { isValid: false, error: 'Booking must be at least 2 days from today' };
  }
  
  return { isValid: true, error: '' };
};

export const getMinimumDate = () => {
  const date = new Date();
  date.setDate(date.getDate() + 2);
  return date.toISOString().slice(0, 16);
};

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
