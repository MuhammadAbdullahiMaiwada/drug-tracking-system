import { useState } from "react";
import Icon from "./Icons";
import Modal from "./Modal";

function Distribution({ distributions, setDistributions, drugs }) {
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({
        drugName: '', quantityIssued: '', quantityReturned: '',
        sourceUnit: '', dateIssued: '', timeIssued: ''  
    });

    const handleSave = () => {
        if (!form.drugName) return;
        setDistributions([...distributions, { ...form, id: Date.now() }]);
        setShowModal(false);
        setForm({
            drugName: '', quantityIssued: '', quantityReturned: '',
            sourceUnit: '', dateIssued: '', timeIssued: ''
        });
    };

    return (
        <div>
            <div className="page-header">
                <div className="page-title">Drug Distribution</div>
                <div className="page-sub">Manage drug issues and returns to hospital units</div>
            </div>

            <div className="card">
                <div className="card-header">
                    <span className="card-title">Distribution Records ({distributions.length})</span>
                    <button className="btn-sm btn-accent" onClick={() => setShowModal(true)}>
                        <Icon name="plus" size={14} /> Issue Drugs
                    </button>
                </div>

                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Drug Name</th><th>Qty Issued</th><th>Qty Returned</th>
                                <th>Source Unit</th><th>Date Issued</th><th>Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {distributions.map(d => (
                                <tr key={d.id}>
                                    <td style={{ fontWeight: 600 }}>{d.drugName}</td>
                                    <td><span className="badge-status badge-danger"><span className="dot" />{d.quantityIssued}</span></td> 
                                    <td><span className="badge-status badge-ok"><span className="dot" />{d.quantityReturned || 0}</span></td>
                                    <td>{d.sourceUnit}</td>
                                    <td style={{ color: 'var(--muted)' }}>{d.dateIssued}</td>
                                    <td style={{ color: 'var(--muted)' }}>{d.timeIssued}</td>
                                </tr>
                            ))}
                            {distributions.length === 0 && (
                                <tr><td colSpan={6} className="empty-state">No distribution records yet</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <Modal title="Issue Drugs" onClose={() => setShowModal(false)} onSave={handleSave} saveLabel="Save Distribution">
                    <div className="form-grid">
                        <div className="form-field full">
                            <label>Drug Name</label> 
                            <select value={form.drugName} onChange={e => setForm({ ...form, drugName: e.target.value })}>
                                <option value="">Select drug...</option>
                                {drugs.map(d => (
                                    <option key={d.id} value={d.name}>{d.name} (Balance: {d.balance})</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-field">
                            <label>Quantity Issued</label>
                            <input type="number" value={form.quantityIssued} onChange={e => setForm({ ...form, quantityIssued: e.target.value })} />
                        </div>
                        <div className="form-field">
                            <label>Quantity Returned</label>
                            <input type="number" value={form.quantityReturned} onChange={e => setForm({ ...form, quantityReturned: e.target.value })} />
                        </div>
                        <div className="form-field">
                            <label>Source Unit / Ward</label>
                            <input type="text" value={form.sourceUnit} onChange={e => setForm({ ...form, sourceUnit: e.target.value })} placeholder="e.g. Ward A, OPD" />  
                        </div>
                        <div className="form-field">
                            <label>Date Issued</label>
                            <input type="date" value={form.dateIssued} onChange={e => setForm({ ...form, dateIssued: e.target.value })} /> 
                        </div>
                        <div className="form-field">
                            <label>Time Issued</label>
                            <input type="time" value={form.timeIssued} onChange={e => setForm({ ...form, timeIssued: e.target.value })} />
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
}

export default Distribution;