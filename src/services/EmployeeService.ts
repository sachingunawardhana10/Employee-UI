
import axios from 'axios';

const API_URL = 'http://localhost:8080/api/employees';

export const getEmployees = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const addEmployee = async (employee: {
  fullName: string;
  email: string;
  phone: string;
  department: string;
  salary: number;
}) => {
  const response = await axios.post(API_URL, employee);
  return response.data;
};

export const getEmployeeById = async (id: string) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const updateEmployee = async (
  id: string,
  employee: {
    fullName: string;
    email: string;
    phone: string;
    department: string;
    salary: number;
  }
) => {
  const response = await axios.put(`${API_URL}/${id}`, employee);
  return response.data;
};

export const deleteEmployee = async (id: number) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};