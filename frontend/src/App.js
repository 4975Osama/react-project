import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom';

// Import Components
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';

// Import Bootstrap CSS only
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
    return (
        <Router>
            <div className="App">
                {/* Navigation Bar */}
                <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                    <div className="container">
                        <Link className="navbar-brand" to="/">
                            🏢 Management System
                        </Link>
                        
                        <button 
                            className="navbar-toggler" 
                            type="button" 
                            data-bs-toggle="collapse" 
                            data-bs-target="#navbarNav"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        
                        <div className="collapse navbar-collapse" id="navbarNav">
                            <ul className="navbar-nav me-auto">
                                <li className="nav-item">
                                    <NavLink 
                                        className={({isActive}) => 
                                            `nav-link ${isActive ? 'active' : ''}`
                                        } 
                                        to="/"
                                    >
                                        🏠 Home
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink 
                                        className={({isActive}) => 
                                            `nav-link ${isActive ? 'active' : ''}`
                                        } 
                                        to="/employees"
                                    >
                                        👥 Employees
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink 
                                        className={({isActive}) => 
                                            `nav-link ${isActive ? 'active' : ''}`
                                        } 
                                        to="/users"
                                    >
                                        👤 Users
                                    </NavLink>
                                </li>
                            </ul>
                            
                            <ul className="navbar-nav">
                                <li className="nav-item">
                                    <Link className="nav-link" to="/employees/add">
                                        ➕ Add Employee
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>

                {/* Main Content */}
                <main>
                    <Routes>
                        {/* Home Route */}
                        <Route path="/" element={<Home />} />
                        
                        {/* Employee Routes */}
                        <Route path="/employees" element={<EmployeeList />} />
                        <Route path="/employees/add" element={<EmployeeForm />} />
                        <Route path="/employees/edit/:id" element={<EmployeeForm />} />
                        
                        {/* User Routes */}
                        <Route path="/users" element={<UserList />} />
                        <Route path="/users/add" element={<UserForm />} />
                        <Route path="/users/edit/:id" element={<UserForm />} />
                    </Routes>
                </main>

                {/* Footer */}
                <footer className="bg-dark text-white text-center py-3 mt-5">
                    <p className="mb-0">
                        © 2024 Management System. All rights reserved.
                    </p>
                </footer>
            </div>
        </Router>
    );
}

// Home Component
function Home() {
    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-12 text-center mb-5">
                    <h1 className="display-4">
                        🏢 Welcome to Management System
                    </h1>
                    <p className="lead text-muted">
                        Manage your employees and users efficiently
                    </p>
                </div>
            </div>
            
            <div className="row justify-content-center">
                {/* Employee Card */}
                <div className="col-md-4 mb-4">
                    <div className="card h-100 shadow-sm">
                        <div className="card-body text-center">
                            <div style={{fontSize: '4rem'}}>👥</div>
                            <h3 className="card-title mt-3">Employees</h3>
                            <p className="card-text text-muted">
                                Add, edit, and manage employee records
                            </p>
                            <Link to="/employees" className="btn btn-primary">
                                ➡️ Go to Employees
                            </Link>
                        </div>
                    </div>
                </div>
                
                {/* Users Card */}
                <div className="col-md-4 mb-4">
                    <div className="card h-100 shadow-sm">
                        <div className="card-body text-center">
                            <div style={{fontSize: '4rem'}}>👤</div>
                            <h3 className="card-title mt-3">Users</h3>
                            <p className="card-text text-muted">
                                Manage system users and access
                            </p>
                            <Link to="/users" className="btn btn-success">
                                ➡️ Go to Users
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;