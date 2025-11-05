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
    const [loading, setLoading] = useState(true);
    const [selectedIds, setSelectedIds] = useState([]);

    useEffect(() => {
        loadAppointments();
    }, []);

    const loadAppointments = async () => {
        setLoading(true);
        const data = await getAllAppointments();
        setAppointments(data);
        setLoading(false);
        setSelectedIds([]);
    };

    const handleCheckboxToggle = (id) => {
        setSelectedIds(prev => {
            if (prev.includes(id)) {
                return prev.filter(selectedId => selectedId !== id);
            } else {
                return [...prev, id];
            }
        });
    };

    // Handle select all checkbox
    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelectedIds(appointments.map(apt => apt.id));
        } else {
            setSelectedIds([]);
        }
    };

    // Bulk delete selected appointments
    const handleBulkDelete = async () => {
        if (window.confirm(`Are you sure you want to delete ${selectedIds.length} appointment(s)?`)) {
            for (const id of selectedIds) {
                await deleteAppointment(id);
            }
            loadAppointments();
        }
    };

    // Bulk update status
    const handleBulkStatusUpdate = async (status) => {
        if (window.confirm(`Update ${selectedIds.length} appointment(s) to ${status}?`)) {
            for (const id of selectedIds) {
                await updateAppointment(id, { status });
            }
            loadAppointments();
        }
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

    const confirmDelete = async () => {
        if (deleteConfirm) {
            await deleteAppointment(deleteConfirm);
            loadAppointments();
            setDeleteConfirm(null);
        }
    };

    const cancelDelete = () => {
        setDeleteConfirm(null);
    };

    const handleSaveEdit = async (formData) => {
        await updateAppointment(selectedAppointment.id, formData);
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

            {/* Bulk Actions Bar */}
            {selectedIds.length > 0 && (
                <div className="bulk-actions-bar">
                    <span className="bulk-actions-label">
                        {selectedIds.length} selected
                    </span>
                    <div className="bulk-actions-buttons">
                        <button
                            className="btn-bulk btn-bulk-pending"
                            onClick={() => handleBulkStatusUpdate('pending')}
                        >
                            Mark as Pending
                        </button>
                        <button
                            className="btn-bulk btn-bulk-completed"
                            onClick={() => handleBulkStatusUpdate('completed')}
                        >
                            Mark as Completed
                        </button>
                        <button
                            className="btn-bulk btn-bulk-cancelled"
                            onClick={() => handleBulkStatusUpdate('cancelled')}
                        >
                            Mark as Cancelled
                        </button>
                        <button
                            className="btn-bulk btn-bulk-delete"
                            onClick={handleBulkDelete}
                        >
                            Delete Selected
                        </button>
                    </div>
                </div>
            )}

            <div className="appointments-table-container">
                {loading ? (
                    <div className="no-appointments">
                        <p>Loading appointments...</p>
                    </div>
                ) : appointments.length === 0 ? (
                    <div className="no-appointments">
                        <p>No appointments yet. Visit the customer page to create one.</p>
                    </div>
                ) : (
                    <table className="appointments-table">
                        <thead>
                            <tr>
                                <th>
                                            <input
                                                type="checkbox"
                                                onChange={handleSelectAll}
                                                checked={selectedIds.length === appointments.length && appointments.length > 0}
                                                title="Select All"
                                            />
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
                                <tr key={appointment.id} className={selectedIds.includes(appointment.id) ? 'selected-row' : ''}>
                                    <td>
                                        <input
                                            type="checkbox"
                                            checked={selectedIds.includes(appointment.id)}
                                            onChange={() => handleCheckboxToggle(appointment.id)}
                                        />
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
                                            className="btn-action btn-edit"
                                            onClick={() => handleEdit(appointment)}
                                            title="Edit"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="btn-action btn-view"
                                            onClick={() => handleView(appointment)}
                                            title="View"
                                        >
                                            View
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
