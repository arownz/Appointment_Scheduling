import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createAppointment } from '../utils/database';
import { validateAppointmentForm, getMinimumDate } from '../utils/validation';
import './CustomerPage.css';

const CustomerPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        contactNumber: '',
        bookingDateTime: ''
    });
    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState('');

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

        if (successMessage) {
            setSuccessMessage('');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate form
        const validation = validateAppointmentForm(formData);

        if (!validation.isValid) {
            setErrors(validation.errors);
            return;
        }

        try {
            await createAppointment(formData);
            setSuccessMessage('Appointment booked successfully!');

            setFormData({
                name: '',
                contactNumber: '',
                bookingDateTime: ''
            });
            setErrors({});

            setTimeout(() => {
                navigate('/admin');
            }, 2000);
        } catch {
            setErrors({ submit: 'Failed to create appointment. Please try again.' });
        }
    };

    return (
        <div className="customer-page">
            <div className="page-header">
                <h1>Customer Page</h1>
                <Link to="/admin" className="btn btn-admin">
                    Go to Admin Page
                </Link>
            </div>

            <div className="appointment-form-container">
                <div className="form-card">
                    <h2>Add an Appointment</h2>

                    {successMessage && (
                        <div className="success-message">
                            {successMessage}
                        </div>
                    )}

                    {errors.submit && (
                        <div className="error-message-box">
                            {errors.submit}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                                className={errors.name ? 'error' : ''}
                            />
                            {errors.name && <span className="error-text">{errors.name}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="contactNumber">Contact Number</label>
                            <input
                                type="tel"
                                id="contactNumber"
                                name="contactNumber"
                                placeholder="Enter your contact number"
                                value={formData.contactNumber}
                                onChange={handleChange}
                                className={errors.contactNumber ? 'error' : ''}
                                inputMode="numeric"
                                pattern="[0-9]*"
                            />
                            {errors.contactNumber && <span className="error-text">{errors.contactNumber}</span>}
                            <small className="field-hint">Please enter 8-15 digits</small>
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
                            {errors.bookingDateTime && <span className="error-text">{errors.bookingDateTime}</span>}
                            <small className="field-hint">Minimum 2 days from today</small>
                        </div>

                        <button type="submit" className="btn btn-submit">
                            Submit Appointment
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
};

export default CustomerPage;
