import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllAppointments, deleteAppointment, updateAppointment } from '../utils/database';
import ViewModal from '../components/ViewModal';
import EditModal from '../components/EditModal';
import './AdminPage.css';

const AdminPage = () => {
    const [appointments, setAppointments] = useState([]);
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [showViewModal, setShowViewModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState(null);

    // Load appointments on component mount
    useEffect(() => {
        loadAppointments();
    }, []);

    const loadAppointments = () => {
        const data = getAllAppointments();
        setAppointments(data);
    };

    const handleView = (appointment) => {
        setSelectedAppointment(appointment);
        setShowViewModal(true);
    };

    const handleEdit = (appointment) => {
        setSelectedAppointment(appointment);
        setShowEditModal(true);
    };

    const handleDelete = (id) => {
        setDeleteConfirm(id);
    };

    const confirmDelete = () => {
        if (deleteConfirm) {
            deleteAppointment(deleteConfirm);
            loadAppointments();
            setDeleteConfirm(null);
        }
    };

    const cancelDelete = () => {
        setDeleteConfirm(null);
    };

    const handleSaveEdit = (formData) => {
        updateAppointment(selectedAppointment.id, formData);
        loadAppointments();
        setShowEditModal(false);
        setSelectedAppointment(null);
    };

    const formatDateTime = (dateTime) => {
        const date = new Date(dateTime);
        return date.toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="admin-page">
            <div className="page-header">
                <h1>Admin Page</h1>
                <Link to="/customer" className="btn btn-customer">
                    Go to Customer Page
                </Link>
            </div>

            <div className="appointments-table-container">
                {appointments.length === 0 ? (
                    <div className="no-appointments">
                        <p>No appointments yet. Visit the customer page to create one.</p>
                    </div>
                ) : (
                    <table className="appointments-table">
                        <thead>
                            <tr>
                                <th>
                                    <input type="checkbox" disabled />
                                </th>
                                <th>Name</th>
                                <th>Contact Number</th>
                                <th>Booking Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {appointments.map((appointment) => (
                                <tr key={appointment.id}>
                                    <td>
                                        <input type="checkbox" />
                                    </td>
                                    <td>{appointment.name}</td>
                                    <td>{appointment.contactNumber}</td>
                                    <td>{formatDateTime(appointment.bookingDateTime)}</td>
                                    <td>
                                        <span className={`status-badge ${appointment.status}`}>
                                            {appointment.status}
                                        </span>
                                    </td>
                                    <td className="action-buttons">
                                        <button
                                            className="btn-action btn-view"
                                            onClick={() => handleView(appointment)}
                                            title="View"
                                        >
                                            View
                                        </button>
                                        <button
                                            className="btn-action btn-edit"
                                            onClick={() => handleEdit(appointment)}
                                            title="Edit"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="btn-action btn-delete"
                                            onClick={() => handleDelete(appointment.id)}
                                            title="Delete"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* View Modal */}
            {showViewModal && (
                <ViewModal
                    appointment={selectedAppointment}
                    onClose={() => {
                        setShowViewModal(false);
                        setSelectedAppointment(null);
                    }}
                />
            )}

            {/* Edit Modal */}
            {showEditModal && (
                <EditModal
                    appointment={selectedAppointment}
                    onClose={() => {
                        setShowEditModal(false);
                        setSelectedAppointment(null);
                    }}
                    onSave={handleSaveEdit}
                />
            )}

            {/* Delete Confirmation Dialog */}
            {deleteConfirm && (
                <div className="modal-overlay" onClick={cancelDelete}>
                    <div className="modal-content confirm-dialog" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Confirm Delete</h2>
                        </div>
                        <div className="modal-body">
                            <p>Are you sure you want to delete this appointment?</p>
                            <p className="warning-text">This action cannot be undone.</p>
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-secondary" onClick={cancelDelete}>
                                Cancel
                            </button>
                            <button className="btn btn-danger" onClick={confirmDelete}>
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            
        </div>
    );
};

export default AdminPage;
