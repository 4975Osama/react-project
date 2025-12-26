import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { employeeService } from '../services/api';

const EmployeeForm = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);

    const [employee, setEmployee] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        department: '',
        designation: '',
        salary: '',
        hireDate: '',
        isActive: true
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Department options
    const departments = [
        'IT',
        'HR',
        'Finance',
        'Marketing',
        'Sales',
        'Operations',
        'Engineering',
        'Design'
    ];

    // Designation options
    const designations = [
        'Junior Developer',
        'Senior Developer',
        'Team Lead',
        'Manager',
        'Director',
        'VP',
        'CEO',
        'Intern',
        'Analyst',
        'Consultant'
    ];

    // Fetch employee data (wrapped in useCallback)
    const fetchEmployee = useCallback(async () => {
        try {
            setLoading(true);
            const response = await employeeService.getEmployeeById(id);
            setEmployee(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch employee details');
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        if (isEditMode) {
            fetchEmployee();
        }
    }, [isEditMode, fetchEmployee]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setEmployee(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        // Prepare data
        const employeeData = {
            ...employee,
            salary: employee.salary ? parseFloat(employee.salary) : null
        };

        try {
            if (isEditMode) {
                await employeeService.updateEmployee(id, employeeData);
                setSuccess('Employee updated successfully!');
            } else {
                await employeeService.createEmployee(employeeData);
                setSuccess('Employee created successfully!');
            }
            
            // Redirect after 1 second
            setTimeout(() => {
                navigate('/employees');
            }, 1000);

        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save employee. Please try again.');
            setLoading(false);
        }
    };

    const handleCancel = () => {
        navigate('/employees');
    };

    if (loading && isEditMode && !employee.firstName) {
        return (
            <div className="container mt-4 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card shadow">
                        <div className="card-header bg-primary text-white">
                            <h4 className="mb-0">
                                {isEditMode ? '✏️ Edit Employee' : '➕ Add New Employee'}
                            </h4>
                        </div>
                        <div className="card-body">
                            {/* Error Alert */}
                            {error && (
                                <div className="alert alert-danger alert-dismissible fade show">
                                    ⚠️ {error}
                                    <button 
                                        type="button" 
                                        className="btn-close" 
                                        onClick={() => setError('')}
                                    ></button>
                                </div>
                            )}

                            {/* Success Alert */}
                            {success && (
                                <div className="alert alert-success">
                                    ✅ {success}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                {/* Name Row */}
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label htmlFor="firstName" className="form-label">
                                            First Name <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="firstName"
                                            name="firstName"
                                            value={employee.firstName}
                                            onChange={handleChange}
                                            required
                                            placeholder="Enter first name"
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="lastName" className="form-label">
                                            Last Name <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="lastName"
                                            name="lastName"
                                            value={employee.lastName}
                                            onChange={handleChange}
                                            required
                                            placeholder="Enter last name"
                                        />
                                    </div>
                                </div>

                                {/* Email & Phone Row */}
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label htmlFor="email" className="form-label">
                                            Email <span className="text-danger">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            id="email"
                                            name="email"
                                            value={employee.email}
                                            onChange={handleChange}
                                            required
                                            placeholder="Enter email"
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="phone" className="form-label">
                                            Phone
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="phone"
                                            name="phone"
                                            value={employee.phone || ''}
                                            onChange={handleChange}
                                            placeholder="Enter phone number"
                                        />
                                    </div>
                                </div>

                                {/* Department & Designation Row */}
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label htmlFor="department" className="form-label">
                                            Department
                                        </label>
                                        <select
                                            className="form-select"
                                            id="department"
                                            name="department"
                                            value={employee.department || ''}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Department</option>
                                            {departments.map(dept => (
                                                <option key={dept} value={dept}>{dept}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="designation" className="form-label">
                                            Designation
                                        </label>
                                        <select
                                            className="form-select"
                                            id="designation"
                                            name="designation"
                                            value={employee.designation || ''}
                                            onChange={handleChange}
                                        >
                                            <option value="">Select Designation</option>
                                            {designations.map(desig => (
                                                <option key={desig} value={desig}>{desig}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Salary & Hire Date Row */}
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label htmlFor="salary" className="form-label">
                                            Salary
                                        </label>
                                        <div className="input-group">
                                            <span className="input-group-text">$</span>
                                            <input
                                                type="number"
                                                className="form-control"
                                                id="salary"
                                                name="salary"
                                                value={employee.salary || ''}
                                                onChange={handleChange}
                                                placeholder="Enter salary"
                                                min="0"
                                                step="0.01"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <label htmlFor="hireDate" className="form-label">
                                            Hire Date
                                        </label>
                                        <input
                                            type="date"
                                            className="form-control"
                                            id="hireDate"
                                            name="hireDate"
                                            value={employee.hireDate || ''}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                {/* Active Status */}
                                <div className="mb-4">
                                    <div className="form-check form-switch">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            id="isActive"
                                            name="isActive"
                                            checked={employee.isActive || false}
                                            onChange={handleChange}
                                        />
                                        <label className="form-check-label" htmlFor="isActive">
                                            Active Employee
                                        </label>
                                    </div>
                                </div>

                                {/* Buttons */}
                                <div className="d-flex gap-2">
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <span className="spinner-border spinner-border-sm me-2"></span>
                                                Saving...
                                            </>
                                        ) : (
                                            <>
                                                ✅ {isEditMode ? 'Update Employee' : 'Create Employee'}
                                            </>
                                        )}
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={handleCancel}
                                    >
                                        ❌ Cancel
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeForm;