
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  deleteEmployee,
  getEmployees,
} from '../services/EmployeeService';

interface Employee {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  department: string;
  salary: number;
}

const ListEmployeeComponent: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const data = await getEmployees();
        setEmployees(data);
      } catch (error) {
        console.error('Failed to fetch employees:', error);
      }
    };

    fetchEmployees();
  }, []);

  const handleAddEmployee = () => {
    navigate('/add-employee');
  };

  const handleUpdate = (id: number) => {
    navigate(`/update-employee/${id}`);
  };

  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this employee?'
    );

    if (!confirmed) return;

    try {
      await deleteEmployee(id);

      setEmployees((prev) =>
        prev.filter((employee) => employee.id !== id)
      );
    } catch (error) {
      console.error('Failed to delete employee:', error);
      alert('Failed to delete employee.');
    }
  };

  return (
    <div className="container mt-3">
      <h3 className="text-primary">Employee List</h3>

      <button
        className="btn btn-primary mb-3"
        onClick={handleAddEmployee}
      >
        Add Employee
      </button>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.fullName}</td>
              <td>{employee.email}</td>
              <td>{employee.phone}</td>
              <td>{employee.department}</td>
              <td>{employee.salary}</td>

              <td>
                <div className="d-flex gap-2">
                  <button
                    type="button"
                    className="btn btn-sm"
                    style={{
                      backgroundColor: '#2563eb',
                      color: 'white',
                      borderRadius: '8px',
                      padding: '7px 16px',
                      border: 'none',
                      fontWeight: 600,
                    }}
                    onClick={() => handleUpdate(employee.id)}
                  >
                    ✏️ Edit
                  </button>

                  <button
                    type="button"
                    className="btn btn-sm"
                    style={{
                      backgroundColor: '#fee2e2',
                      color: '#dc2626',
                      borderRadius: '8px',
                      padding: '7px 16px',
                      border: '1px solid #fecaca',
                      fontWeight: 600,
                    }}
                    onClick={() => handleDelete(employee.id)}
                  >
                    🗑 Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListEmployeeComponent;