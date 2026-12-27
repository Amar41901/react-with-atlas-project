import { useState } from 'react';
import { api } from '../api';

const empty = { name: '', code: '', location: '' };

export default function DepartmentSection({ departments, reload, notify }) {
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const reset = () => {
    setForm(empty);
    setEditId(null);
  };

  const save = async (e) => {
    e.preventDefault(); // stop the page from reloading
    try {
      await api(editId ? `/departments/${editId}` : '/departments', {
        method: editId ? 'PATCH' : 'POST',
        body: JSON.stringify(form),
      });
      notify('Department saved');
      reset();
      await reload();
    } catch (err) {
      notify(err.message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this department?')) return;
    try {
      await api(`/departments/${id}`, { method: 'DELETE' });
      notify('Department deleted');
      if (id === editId) reset();
      await reload();
    } catch (err) {
      notify(err.message);
    }
  };

  const edit = ({ _id, name, code, location }) => {
    setEditId(_id);
    setForm({ name, code, location });
  };

  return (
    <section>
      <h2>Departments</h2>
      <form onSubmit={save}>
        <input name="name" placeholder="Name" value={form.name} onChange={change} required />
        <input name="code" placeholder="Code" value={form.code} onChange={change} required />
        <input name="location" placeholder="Location" value={form.location} onChange={change} required />
        <button type="submit">{editId ? 'Update' : 'Add'}</button>
        {editId && <button type="button" onClick={reset}>Cancel</button>}
      </form>

      <table>
        <thead>
          <tr><th>Name</th><th>Code</th><th>Location</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {departments.map((d) => (
            <tr key={d._id}>
              <td>{d.name}</td>
              <td>{d.code}</td>
              <td>{d.location}</td>
              <td>
                <button onClick={() => edit(d)}>Edit</button>
                <button onClick={() => remove(d._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}