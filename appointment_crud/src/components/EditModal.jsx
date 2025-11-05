import React, { useState, useEffect } from 'react';
import { validateAppointmentForm, getMinimumDate } from '../utils/validation';
import './Modal.css';

const EditModal = ({ appointment, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        name: '',
        contactNumber: '',
        bookingDateTime: '',
        status: 'pending'
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (appointment) {
            let formattedDateTime = '';
            if (appointment.bookingDateTime) {
                const date = new Date(appointment.bookingDateTime);
                const year = date.getFullYear();
                const month = String(date.getMonth() + 1).padStart(2, '0');
                const day = String(date.getDate()).padStart(2, '0');
                const hours = String(date.getHours()).padStart(2, '0');
                const minutes = String(date.getMinutes()).padStart(2, '0');
                formattedDateTime = `${year}-${month}-${day}T${hours}:${minutes}`;
            }

            setFormData({
                name: appointment.name || '',
                contactNumber: appointment.contactNumber || '',
                bookingDateTime: formattedDateTime,
                status: appointment.status || 'pending'
            });
        }
    }, [appointment]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === 'contactNumber') {
            const digitsOnly = value.replace(/\D/g, '');
            if (digitsOnly.length <= 15) {
                setFormData(prev => ({
                    ...prev,
                    [name]: digitsOnly
                }));
            }
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }

        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const validation = validateAppointmentForm(formData);

        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        onSave(formData);
    };

    if (!appointment) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Edit Appointment</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className={errors.name ? 'error' : ''}
                            />
                            {errors.name && <span className="error-message">{errors.name}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="contactNumber">Contact Number</label>
                            <input
                                type="tel"
                                id="contactNumber"
                                name="contactNumber"
                                value={formData.contactNumber}
                                onChange={handleChange}
                                className={errors.contactNumber ? 'error' : ''}
                                inputMode="numeric"
                                pattern="[0-9]*"
                            />
                            {errors.contactNumber && <span className="error-message">{errors.contactNumber}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="bookingDateTime">Booking Date and Time</label>
                            <input
                                type="datetime-local"
                                id="bookingDateTime"
                                name="bookingDateTime"
                                value={formData.bookingDateTime}
                                onChange={handleChange}
                                min={getMinimumDate()}
                                className={errors.bookingDateTime ? 'error' : ''}
                            />
                            {errors.bookingDateTime && <span className="error-message">{errors.bookingDateTime}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="status">Status</label>
                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="pending">Pending</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditModal;
