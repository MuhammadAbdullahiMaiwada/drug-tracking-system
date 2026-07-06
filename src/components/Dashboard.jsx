import Icon from "./Icons";
import { isExpired, isExpiringSoon } from '../utils/helpers';

function Dashboard({ drugs, patients, procurements, distributions }) {
    const expired = drugs.filter(d => isExpired(d.expiryDate));           
    const expiringSoon = drugs.filter(d => !isExpired(d.expiryDate) && isExpiringSoon(d.expiryDate)); 
    const totalValue = drugs.reduce((s, d) => s + d.cost * d.balance, 0);

    const statCards = [
        { label: 'Total Drugs', value: drugs.length, icon: 'pill', accent: 'var(--accent)', delay: '0s' },
        { label: 'Total Patients', value: patients.length, icon: 'users', accent: 'var(--accent2)', delay: '0.1s' },
        { label: 'Procurements', value: procurements.length, icon: 'cart', accent: 'var(--accent3)', delay: '0.2s' },
        { label: 'Distributions', value: distributions.length, icon: 'truck', accent: '#a855f7', delay: '0.3s' },
    ];

    return (
        <div>
            <div className="page-header">
                <div className="page-title">Dashboard</div>
                <div className="page-sub">Welcome back - here's what's happening in the pharmacy today.</div>
            </div>

            <div className="stats-grid">
                {statCards.map((c, i) => (
                    <div className="stat-card" key={i} style={{ '--card-accent': c.accent, animationDelay: c.delay }}>
                        <div className="stat-icon"><Icon name={c.icon} size={18} /></div>
                        <div className="stat-value">{c.value}</div>
                        <div className="stat-label">{c.label}</div>
                    </div>
                ))}
            </div>

            <div className="grid2">  
                {/* Alerts */}
                <div className="card">
                    <div className="card-header">
                        <span className="card-title">Drug Alerts</span>
                        <span className="badge-status badge-danger">
                            <span className="dot" /> {expired.length + expiringSoon.length} alerts
                        </span>
                    </div>
                    <div className="alert-list">
                        {expired.length === 0 && expiringSoon.length === 0 && (
                            <div className="empty-state">No alerts - all drugs are within date</div>
                        )}
                        {expired.map(d => (
                            <div className="alert-item" key={d.id}>
                                <div className="alert-icon expired"><Icon name="alert" size={16} /></div>
                                <div className="alert-text">
                                    <div className="alert-name">{d.name}</div>
                                    <div className="alert-date">Expired: {d.expiryDate}</div>
                                </div>
                                <span className="badge-status badge-danger"><span className="dot" />Expired</span>
                            </div>
                        ))}
                        {expiringSoon.map(d => (
                            <div className="alert-item" key={d.id}>
                                <div className="alert-icon soon"><Icon name="alert" size={16} /></div>
                                <div className="alert-text">
                                    <div className="alert-name">{d.name}</div>
                                    <div className="alert-date">Expires: {d.expiryDate}</div>
                                </div>
                                <span className="badge-status badge-warn"><span className="dot" />Expiring soon</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Distributions */}
                <div className="card">
                    <div className="card-header">
                        <span className="card-title">Recent Distributions</span>
                    </div>
                    <div className="table-wrap">
                        <table>
                            <thead>
                                <tr><th>Drug</th><th>Issued</th><th>Unit</th><th>Date</th></tr>
                            </thead>
                            <tbody>
                                {distributions.slice(0, 5).map(d => (
                                    <tr key={d.id}>
                                        <td style={{ fontWeight: 500 }}>{d.drugName}</td>
                                        <td>{d.quantityIssued}</td>
                                        <td><span className="badge-status badge-blue"><span className="dot" />{d.sourceUnit}</span></td>
                                        <td style={{ color: 'var(--muted)' }}>{d.dateIssued}</td>
                                    </tr>
                                ))}
                                {distributions.length === 0 && (
                                    <tr><td colSpan="4" style={{ textAlign: 'center', color: 'var(--muted)', padding: 24 }}>No distributions yet</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Inventory Overview */}
            <div className="card">
                <div className="card-header">
                    <span className="card-title">Inventory Overview</span>
                    <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-head)', fontWeight: 700 }}>
                        Total Value: ₦{totalValue.toLocaleString()}
                    </span>
                </div>
                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr><th>Drug Name</th><th>Quantity</th><th>Balance</th><th>Cost (₦)</th><th>Expiry</th><th>Status</th></tr>
                        </thead>
                        <tbody>
                            {drugs.map(d => {
                                const exp = isExpired(d.expiryDate);
                                const soon = !exp && isExpiringSoon(d.expiryDate);
                                return (
                                    <tr key={d.id}>
                                        <td style={{ fontWeight: 500 }}>{d.name}</td>
                                        <td>{d.quantity}</td>
                                        <td>{d.balance}</td>
                                        <td>₦{d.cost.toLocaleString()}</td>
                                        <td style={{ color: exp ? 'var(--danger)' : soon ? 'var(--warn)' : 'var(--muted)' }}>{d.expiryDate}</td>
                                        <td>
                                            {exp
                                                ? <span className="badge-status badge-danger"><span className="dot" />Expired</span>
                                                : soon
                                                    ? <span className="badge-status badge-warn"><span className="dot" />Expiring soon</span>
                                                    : <span className="badge-status badge-ok"><span className="dot" />Good</span>}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;