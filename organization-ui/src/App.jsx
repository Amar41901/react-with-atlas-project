import { useCallback, useEffect, useState } from 'react';
import { api } from './api';
import DepartmentSection from './components/DepartmentSection';
import EmployeeSection from './components/EmployeeSection';
import './App.css';

export default function App() {
  const [departments, setDepartments] = useState([]);
  const [message, setMessage] = useState('');

  const loadDepartments = useCallback(async () => {
    try {
      const result = await api('/departments');
      setDepartments(result.data);
    } catch (err) {
      setMessage(err.message);
    }
  }, []);

  useEffect(() => {
    loadDepartments();
  }, [loadDepartments]);

  return (
    <main>
      <h1>Organization Manager</h1>
      {message && <p className="message">{message}</p>}
      <DepartmentSection
        departments={departments}
        reload={loadDepartments}
        notify={setMessage}
      />
      <EmployeeSection departments={departments} notify={setMessage} />
    </main>
  );
}