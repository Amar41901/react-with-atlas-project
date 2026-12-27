import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';

const empty = { name: '', email: '', salary: '', designation: '', department: '' };

export default function EmployeeSection({ departments, notify }) {
  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const load = useCallback(async () => {
    try {
      const result = await api(`/employees?page=${page}&limit=5`);
      // If the last record on a page was deleted, go back one page
      if (result.data.length === 0 && page > 1) return setPage(page - 1);
      setEmployees(result.data);
      setPages(result.pages || 1);
    } catch (err) {
      notify(err.message);
    }
  }, [page, notify]);

  // Reload when the page or the departments change
  useEffect(() => {
    load();
  }, [load, departments]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const reset = () => {
    setForm(empty);
    setEditId(null);
  };

  const save = async (e) => {
    e.preventDefault();
    try {
      await api(editId ? `/employees/${editId}` : '/employees', {
        method: editId ? 'PATCH' : 'POST',
        body: JSON.stringify({ ...form, salary: Number(form.salary) }),
      });
      notify('Employee saved');
      reset();
      await load();
    } catch (err) {
      notify(err.message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    try {
      await api(`/employees/${id}`, { method: 'DELETE' });
      notify('Employee deleted');
      if (id === editId) reset();
      await load();
    } catch (err) {
      notify(err.message);
    }
  };

  const edit = (emp) => {
    setEditId(emp._id);
    setForm({
      name: emp.name,
      email: emp.email,
      salary: emp.salary,
      designation: emp.designation,
      department: emp.department?._id ?? '',
    });
  };

  return (
    <section>
      <h2>Employees</h2>
      <form onSubmit={save}>
        <input name="name" placeholder="Name" value={form.name} onChange={change} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} required />
        <input name="salary" type="number" min="0" placeholder="Salary" value={form.salary} onChange={change} required />
        <input name="designation" placeholder="Designation" value={form.designation} onChange={change} required />
        <select name="department" value={form.department} onChange={change} required>
          <option value="">Select department</option>
          {departments.map((d) => (
            <option key={d._id} value={d._id}>{d.name}</option>
          ))}
        </select>
        <button type="submit">{editId ? 'Update' : 'Add'}</button>
        {editId && <button type="button" onClick={reset}>Cancel</button>}
      </form>

      <button onClick={load}>Refresh</button>
      <table>
        <thead>
          <tr><th>Name</th><th>Email</th><th>Salary</th><th>Designation</th><th>Department</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.salary}</td>
              <td>{emp.designation}</td>
              <td>{emp.department?.name}</td>
              <td>
                <button onClick={() => edit(emp)}>Edit</button>
                <button onClick={() => remove(emp._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
      <span> Page {page} of {pages} </span>
      <button disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
    </section>
  );
}