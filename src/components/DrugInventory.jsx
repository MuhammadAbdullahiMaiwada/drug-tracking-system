import { useState } from "react";
import Icon from "./Icons";
import Modal from './Modal';
import { isExpired, isExpiringSoon } from "../utils/helpers";

function DrugInventory({ drugs, setDrugs }) {
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editDrug, setEditDrug] = useState(null);
    const [form, setForm] = useState({
        name: '', quantity: '', balance: '', cost: '',
        manufacturer: '', datePurchase: '', manufacturerDate: '', expiryDate: ''
    });

    const filtered = drugs.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));

    const openAdd = () => {
        setForm({ name: '', quantity: '', balance: '', cost: '', manufacturer: '', datePurchase: '', manufacturerDate: '', expiryDate: '' });
        setEditDrug(null);
        setShowModal(true);
    };

    const openEdit = (d) => {
        setForm({ ...d, quantity: String(d.quantity), balance: String(d.balance), cost: String(d.cost) });
        setEditDrug(d.id);
        setShowModal(true);
    };

    const handleSave = () => {
        if (!form.name) return;
        if (editDrug) {
            setDrugs(drugs.map(d => d.id === editDrug
                ? { ...d, ...form, quantity: Number(form.quantity), balance: Number(form.balance), cost: Number(form.cost) }
                : d
            ));
        } else {
            setDrugs([...drugs, {
                ...form, id: Date.now(),
                quantity: Number(form.quantity),
                balance: Number(form.balance),
                cost: Number(form.cost)
            }]);
        }
        setShowModal(false);
    };

    const handleDelete = (id) => {
        if (window.confirm('Delete this drug?')) setDrugs(drugs.filter(d => d.id !== id));
    };

    return (
        <div>
            <div className="page-header">
                <div className="page-title">Drug Inventory</div>
                <div className="page-sub">Manage all registered drugs in the system</div>
            </div>

            <div className="card">
                <div className="card-header">
                    <span className="card-title">All Drugs ({filtered.length})</span>
                    <div className="search-row">
                        <div className="search-input">
                            <Icon name="search" size={14} />
                            <input placeholder="Search drugs..." value={search} onChange={e => setSearch(e.target.value)} />
                        </div>
                        <button className="btn-sm btn-accent" onClick={openAdd}>
                            <Icon name="plus" size={14} /> Add Drug
                        </button>
                    </div>
                </div>

                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Drug Name</th><th>Qty</th><th>Balance</th><th>Cost (₦)</th>
                                <th>Manufacturer</th><th>Expiry</th><th>Status</th><th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(d => {
                                const exp = isExpired(d.expiryDate);
                                const soon = !exp && isExpiringSoon(d.expiryDate);
                                return (
                                    <tr key={d.id}>
                                        <td style={{ fontWeight: 600 }}>{d.name}</td>
                                        <td>{d.quantity}</td>
                                        <td>{d.balance}</td>
                                        <td>₦{d.cost.toLocaleString()}</td>
                                        <td style={{ color: 'var(--muted)' }}>{d.manufacturer}</td>
                                        <td style={{ color: exp ? 'var(--danger)' : soon ? 'var(--warn)' : 'var(--muted)' }}>{d.expiryDate}</td>
                                        <td>
                                            {exp
                                                ? <span className="badge-status badge-danger"><span className="dot" />Expired</span>
                                                : soon
                                                    ? <span className="badge-status badge-warn"><span className="dot" />Soon</span>
                                                    : <span className="badge-status badge-ok"><span className="dot" />Good</span>
                                            }
                                        </td>
                                        <td>
                                            <div className="actions">
                                                <div className="icon-btn" onClick={() => openEdit(d)}><Icon name="edit" size={14} /></div>
                                                <div className="icon-btn danger" onClick={() => handleDelete(d.id)}><Icon name="trash" size={14} /></div>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                            {filtered.length === 0 && (
                                <tr><td colSpan="8" className="empty-state">No drugs found</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <Modal
                    title={editDrug ? 'Edit Drug' : 'Add New Drug'}
                    onClose={() => setShowModal(false)}
                    onSave={handleSave}
                    saveLabel={editDrug ? 'Update' : 'Save Drug'}
                >
                    <div className="form-grid">
                        <div className="form-field full">
                            <label>Drug Name</label>
                            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Amoxicillin" />
                        </div>
                        <div className="form-field">
                            <label>Quantity</label>
                            <input type="number" value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })} />
                        </div>
                        <div className="form-field">
                            <label>Balance</label>
                            <input type="number" value={form.balance} onChange={e => setForm({ ...form, balance: e.target.value })} />
                        </div>
                        <div className="form-field">
                            <label>Cost (₦)</label>
                            <input type="number" value={form.cost} onChange={e => setForm({ ...form, cost: e.target.value })} />
                        </div>
                        <div className="form-field">
                            <label>Manufacturer</label>
                            <input value={form.manufacturer} onChange={e => setForm({ ...form, manufacturer: e.target.value })} />
                        </div>
                        <div className="form-field">
                            <label>Date of Purchase</label>
                            <input type="date" value={form.datePurchase} onChange={e => setForm({ ...form, datePurchase: e.target.value })} />
                        </div>
                        <div className="form-field">
                            <label>Manufacturing Date</label>
                            <input type="date" value={form.manufacturerDate} onChange={e => setForm({ ...form, manufacturerDate: e.target.value })} />
                        </div>
                        <div className="form-field">
                            <label>Expiry Date</label>
                            <input type="date" value={form.expiryDate} onChange={e => setForm({ ...form, expiryDate: e.target.value })} />  {/* Fixed: was missing setForm call */}
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
}

export default DrugInventory;