import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { employeeService } from '../services/api';

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchEmployees = useCallback(async () => {
        try {
            setLoading(true);
            const response = await employeeService.getAllEmployees();
            setEmployees(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch employees. Make sure backend is running on port 8080.');
            setLoading(false);
            console.error('Error:', err);
        }
    }, []);

    useEffect(() => {
        fetchEmployees();
    }, [fetchEmployees]);

    const handleDelete = async (id, name) => {
        if (window.confirm(`Are you sure you want to delete ${name}?`)) {
            try {
                await employeeService.deleteEmployee(id);
                fetchEmployees(); // Refresh list
                alert('Employee deleted successfully!');
            } catch (err) {
                alert('Failed to delete employee');
                console.error('Error:', err);
            }
        }
    };

    const handleSearch = async (e) => {
        const value = e.target.value;
        setSearchTerm(value);
        
        if (value.trim() === '') {
            fetchEmployees();
        } else {
            try {
                const response = await employeeService.searchEmployees(value);
                setEmployees(response.data);
            } catch (err) {
                console.error('Search error:', err);
            }
        }
    };

    if (loading) {
        return (
            <div className="container mt-4 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p>Loading employees...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mt-4">
                <div className="alert alert-danger">{error}</div>
                <button className="btn btn-primary" onClick={fetchEmployees}>
                    🔄 Retry
                </button>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>👥 Employee Management</h2>
                <Link to="/employees/add" className="btn btn-success">
                    ➕ Add Employee
                </Link>
            </div>

            {/* Search Bar */}
            <div className="row mb-4">
                <div className="col-md-6">
                    <div className="input-group">
                        <span className="input-group-text">🔍</span>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by name..."
                            value={searchTerm}
                            onChange={handleSearch}
                        />
                    </div>
                </div>
                <div className="col-md-6 text-end">
                    <span className="badge bg-primary fs-6">
                        Total: {employees.length} employees
                    </span>
                </div>
            </div>

            {/* Employee Table */}
            {employees.length === 0 ? (
                <div className="alert alert-info text-center">
                    ℹ️ No employees found. Add your first employee!
                </div>
            ) : (
                <div className="table-responsive">
                    <table className="table table-striped table-hover">
                        <thead className="table-dark">
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Department</th>
                                <th>Designation</th>
                                <th>Salary</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees.map((employee) => (
                                <tr key={employee.id}>
                                    <td>{employee.id}</td>
                                    <td>
                                        <strong>
                                            {employee.firstName} {employee.lastName}
                                        </strong>
                                    </td>
                                    <td>{employee.email}</td>
                                    <td>{employee.phone || '-'}</td>
                                    <td>
                                        <span className="badge bg-info">
                                            {employee.department || '-'}
                                        </span>
                                    </td>
                                    <td>{employee.designation || '-'}</td>
                                    <td>
                                        {employee.salary 
                                            ? `$${employee.salary.toLocaleString()}` 
                                            : '-'
                                        }
                                    </td>
                                    <td>
                                        {employee.isActive ? (
                                            <span className="badge bg-success">Active</span>
                                        ) : (
                                            <span className="badge bg-secondary">Inactive</span>
                                        )}
                                    </td>
                                    <td>
                                        <div className="btn-group" role="group">
                                            <Link
                                                to={`/employees/edit/${employee.id}`}
                                                className="btn btn-primary btn-sm"
                                                title="Edit"
                                            >
                                                ✏️
                                            </Link>
                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => handleDelete(
                                                    employee.id, 
                                                    `${employee.firstName} ${employee.lastName}`
                                                )}
                                                title="Delete"
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default EmployeeList;