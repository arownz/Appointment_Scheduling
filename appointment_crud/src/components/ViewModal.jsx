import React from 'react';
import './Modal.css';

const ViewModal = ({ appointment, onClose }) => {
    if (!appointment) return null;

    const formatDateTime = (dateTime) => {
        const date = new Date(dateTime);
        return date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>View Appointment</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>
                <div className="modal-body">
                    <div className="view-field">
                        <label>Name:</label>
                        <p>{appointment.name}</p>
                    </div>
                    <div className="view-field">
                        <label>Contact Number:</label>
                        <p>{appointment.contactNumber}</p>
                    </div>
                    <div className="view-field">
                        <label>Booking Date and Time:</label>
                        <p>{formatDateTime(appointment.bookingDateTime)}</p>
                    </div>
                    <div className="view-field">
                        <label>Status:</label>
                        <p className={`status-badge ${appointment.status}`}>
                            {appointment.status.toUpperCase()}
                        </p>
                    </div>
                </div>
                <div className="modal-footer">
                    <button className="btn btn-secondary" onClick={onClose}>Close</button>
                </div>
            </div>
        </div>
    );
};

export default ViewModal;
