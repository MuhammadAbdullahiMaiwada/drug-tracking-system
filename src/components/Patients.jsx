import { useState } from "react";
import Icon from "./Icons";
import Modal from "./Modal";

function Patients({ patients, setPatients }) {
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({
        name: '', category: 'Inpatient', sex: 'Male',
        age: '', ward: '', dateAdmission: '', prescription: ''
    });

    const handleSave = () => {
        if (!form.name) return;
        setPatients([...patients, { ...form, id: Date.now() }]);
        setShowModal(false);
        setForm({ name: '', category: 'Inpatient', sex: 'Male', age: '', ward: '', dateAdmission: '', prescription: '' });
    };

    const handleDelete = (id) => {
        if (window.confirm('Remove this patient?')) setPatients(patients.filter(p => p.id !== id)); // Fixed: was === (wrong, would delete all except selected)
    };

    return (
        <div>
            <div className="page-header">
                <div className="page-title">Patient Records</div>
                <div className="page-sub">Register and manage hospital patients</div>
            </div>

            <div className="card">
                <div className="card-header">
                    <span className="card-title">Patients ({patients.length})</span>
                    <button className="btn-sm btn-accent" onClick={() => setShowModal(true)}>
                        <Icon name="plus" size={14} />Register Patient
                    </button>
                </div>

                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th><th>Category</th><th>Sex</th><th>Age</th>
                                <th>Ward</th><th>Admission</th><th>Prescription</th><th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {patients.map(p => (
                                <tr key={p.id}>
                                    <td style={{ fontWeight: 600 }}>{p.name}</td>
                                    <td>
                                        <span className={`badge-status ${p.category === 'Inpatient' ? 'badge-blue' : 'badge-ok'}`}>
                                            <span className="dot" />{p.category}
                                        </span>
                                    </td>
                                    <td style={{ color: 'var(--muted)' }}>{p.sex}</td>
                                    <td>{p.age}</td>
                                    <td>{p.ward}</td>
                                    <td style={{ color: 'var(--muted)' }}>{p.dateAdmission}</td>
                                    <td style={{ color: 'var(--muted)', fontSize: 13 }}>{p.prescription}</td>
                                    <td>
                                        <div className="actions">
                                            <div className="icon-btn danger" onClick={() => handleDelete(p.id)}>
                                                <Icon name="trash" size={14} />
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {patients.length === 0 && (
                                <tr><td colSpan={8} className="empty-state">No patients registered</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <Modal title="Register New Patient" onClose={() => setShowModal(false)} onSave={handleSave} saveLabel="Register">  {/* Fixed: was "Registere" */}
                    <div className="form-grid">
                        <div className="form-field full">
                            <label>Full Name</label>
                            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Patient full name" />
                        </div>
                        <div className="form-field">
                            <label>Category</label>
                            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                                <option>Inpatient</option>
                                <option>Outpatient</option>
                            </select>
                        </div>
                        <div className="form-field">
                            <label>Sex</label>
                            <select value={form.sex} onChange={e => setForm({ ...form, sex: e.target.value })}>
                                <option>Male</option>
                                <option>Female</option>
                            </select>
                        </div>
                        <div className="form-field">
                            <label>Age</label>
                            <input type="number" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} />
                        </div>
                        <div className="form-field">
                            <label>Ward / Room</label>
                            <input value={form.ward} onChange={e => setForm({ ...form, ward: e.target.value })} placeholder="e.g. Ward A" />
                        </div>
                        <div className="form-field">
                            <label>Date of Admission</label>
                            <input type="date" value={form.dateAdmission} onChange={e => setForm({ ...form, dateAdmission: e.target.value })} />
                        </div>
                        <div className="form-field full">
                            <label>Prescription</label>
                            <input value={form.prescription} onChange={e => setForm({ ...form, prescription: e.target.value })} placeholder="e.g. Amoxicillin 500mg" />
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
}

export default Patients;