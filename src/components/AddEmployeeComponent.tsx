
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  addEmployee,
  getEmployeeById,
  updateEmployee,
} from '../services/EmployeeService';

const AddEmployeeComponent: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState('');
  const [salary, setSalary] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      const fetchEmployee = async () => {
        try {
          const employee = await getEmployeeById(id);

          setFullName(employee.fullName);
          setEmail(employee.email);
          setPhone(employee.phone);
          setDepartment(employee.department);
          setSalary(String(employee.salary));
        } catch (error) {
          console.error('Failed to fetch employee:', error);
          setErrorMessage('Failed to load employee details.');
        }
      };

      fetchEmployee();
    }
  }, [id]);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setErrorMessage('');

    const employee = {
      fullName,
      email,
      phone,
      department,
      salary: Number(salary),
    };

    try {
      if (id) {
        await updateEmployee(id, employee);
      } else {
        await addEmployee(employee);
      }

      navigate('/');
    } catch (error) {
      console.error('Failed to save employee:', error);
      setErrorMessage('Failed to save employee. Please try again.');
    }
  };

  return (
    <div className="container mt-4">
      <h3 className="text-primary mb-4">
        {id ? 'Update Employee' : 'Add Employee'}
      </h3>

      {errorMessage && (
        <div className="alert alert-danger">{errorMessage}</div>
      )}

      <form onSubmit={handleSubmit} className="card p-3 shadow">

        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Phone</label>
          <input
            type="text"
            className="form-control"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            pattern="[0-9]{10}"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Department</label>
          <input
            type="text"
            className="form-control"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Salary</label>
          <input
            type="number"
            className="form-control"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            min="1"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          {id ? 'Update Employee' : 'Add Employee'}
        </button>

      </form>
    </div>
  );
};

export default AddEmployeeComponent;