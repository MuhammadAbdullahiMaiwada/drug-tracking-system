import { useState } from "react";
import Icon from "./Icons";
import Modal from "./Modal";
import { isExpired } from "../utils/helpers";

function Procurement({ procurements, setProcurements, drugs }) {
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({
        drugName: '', quantity: '', price: '', delivery: '',
        supplier: '', purchaseOrder: '', dateProduction: '',
        expiryDate: '', voucher: ''
    });

    const handleSave = () => {
        if (!form.drugName) return;
        setProcurements([...procurements, {
            ...form, id: Date.now(),
            quantity: Number(form.quantity),
            price: Number(form.price)
        }]);
        setShowModal(false);
        setForm({
            drugName: '', quantity: '', price: '', delivery: '',
            supplier: '', purchaseOrder: '', dateProduction: '',
            expiryDate: '', voucher: ''
        });
    };

    return (
        <div>
            <div className="page-header">
                <div className="page-title">Drug Procurement</div>
                <div className="page-sub">Track and manage all drug procurement records</div>
            </div>

            <div className="card">
                <div className="card-header">
                    <span className="card-title">Procurement Records ({procurements.length})</span>
                    <button className="btn-sm btn-accent" onClick={() => setShowModal(true)}>
                        <Icon name="plus" size={14} />New Procurement
                    </button>
                </div>

                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Drug Name</th><th>Quantity</th><th>Price (₦)</th>
                                <th>Supplier</th><th>Purchase Order</th><th>Expiry</th><th>Voucher</th>
                            </tr>
                        </thead>
                        <tbody>
                            {procurements.map(p => (
                                <tr key={p.id}>
                                    <td style={{ fontWeight: 600 }}>{p.drugName}</td>
                                    <td>{p.quantity}</td>
                                    <td>₦{Number(p.price).toLocaleString()}</td>
                                    <td style={{ color: 'var(--muted)' }}>{p.supplier}</td>
                                    <td><span className="badge-status badge-blue"><span className="dot" />{p.purchaseOrder}</span></td>  {/* Fixed: was bagde-status */}
                                    <td style={{ color: isExpired(p.expiryDate) ? 'var(--danger)' : 'var(--muted)' }}>{p.expiryDate}</td>
                                    <td style={{ color: 'var(--muted)', fontSize: 12 }}>{p.voucher}</td>
                                </tr>
                            ))}
                            {procurements.length === 0 && (
                                <tr><td colSpan={7} className="empty-state">No procurement records yet</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {showModal && (
                <Modal title="New Procurement" onClose={() => setShowModal(false)} onSave={handleSave} saveLabel="Save Procurement">
                    <div className="form-grid">
                        <div className="form-field full">
                            <label>Drug Name</label> 
                            <select value={form.drugName} onChange={e => setForm({ ...form, drugName: e.target.value })}>
                                <option value="">Select drug...</option>
                                {drugs.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                            </select>
                        </div>
                        <div className="form-field">
                            <label>Quantity</label>
                            <input type="number" value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })} />
                        </div>
                        <div className="form-field">
                            <label>Price (₦)</label> 
                            <input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
                        </div>
                        <div className="form-field">
                            <label>Supplier</label>
                            <input value={form.supplier} onChange={e => setForm({ ...form, supplier: e.target.value })} placeholder="Supplier name" />
                        </div>
                        <div className="form-field">
                            <label>Purchase Order</label>
                            <input value={form.purchaseOrder} onChange={e => setForm({ ...form, purchaseOrder: e.target.value })} placeholder="PO-2025-XXX" />
                        </div>
                        <div className="form-field">
                            <label>Delivery Location</label>
                            <input value={form.delivery} onChange={e => setForm({ ...form, delivery: e.target.value })} />
                        </div>
                        <div className="form-field">
                            <label>Date of Production</label>
                            <input type="date" value={form.dateProduction} onChange={e => setForm({ ...form, dateProduction: e.target.value })} />
                        </div>
                        <div className="form-field">
                            <label>Expiry Date</label>
                            <input type="date" value={form.expiryDate} onChange={e => setForm({ ...form, expiryDate: e.target.value })} />
                        </div>
                        <div className="form-field">
                            <label>Receipt Voucher</label>
                            <input value={form.voucher} onChange={e => setForm({ ...form, voucher: e.target.value })} placeholder="RV-XXX" />
                        </div>
                    </div>
                </Modal>
            )}
        </div>
    );
}

export default Procurement;