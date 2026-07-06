import Icon from './Icons';
import { isExpired, isExpiringSoon } from '../utils/helpers';

function ExpiredDrugs({ drugs }) {
    const expired = drugs.filter(d => isExpired(d.expiryDate));
    const expiringSoon = drugs.filter(d => !isExpired(d.expiryDate) && isExpiringSoon(d.expiryDate));

    return (
        <div>
            <div className="page-header">
                <div className="page-title">Drug Expiry Monitor</div>
                <div className="page-sub">Track expired and soon-to-expire drugs</div>
            </div>

            <div className="grid2" style={{ marginBottom: 24 }}>
                <div className="stat-card" style={{ '--card-accent': 'var(--danger)' }}>
                    <div className="stat-icon" style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--danger)' }}>
                        <Icon name="alert" size={18} />
                    </div>
                    <div className="stat-value">{expired.length}</div>
                    <div className="stat-label">Expired Drugs</div>
                </div>
                <div className="stat-card" style={{ '--card-accent': 'var(--warn)' }}>
                    <div className="stat-icon" style={{ background: 'rgba(249,115,22,0.1)', color: 'var(--warn)' }}>
                        <Icon name="alert" size={18} />
                    </div>
                    <div className="stat-value">{expiringSoon.length}</div>
                    <div className="stat-label">Expiring in 90 Days</div>
                </div>
            </div>

            <div className="card" style={{ marginBottom: 20 }}>
                <div className="card-header">
                    <span className="card-title" style={{ color: 'var(--danger)' }}> Expired Drugs</span>
                </div>
                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr><th>Drug Name</th><th>Manufacturer</th><th>Expiry Date</th><th>Balance</th></tr>
                        </thead>
                        <tbody>
                            {expired.map(d => (
                                <tr key={d.id}>
                                    <td style={{ fontWeight: 600, color: 'var(--danger)' }}>{d.name}</td>
                                    <td style={{ color: 'var(--muted)' }}>{d.manufacturer}</td>
                                    <td style={{ color: 'var(--danger)' }}>{d.expiryDate}</td>
                                    <td><span className="badge-status badge-danger"><span className="dot" />{d.balance} remaining</span></td>
                                </tr>
                            ))}
                            {expired.length === 0 && (
                                <tr><td colSpan="4" className="empty-state">No expired drugs ✓</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="card">
                <div className="card-header">
                    <span className="card-title" style={{ color: 'var(--warn)' }}>Expiring Within 90 Days</span>
                </div>
                <div className="table-wrap">
                    <table>
                        <thead>
                            <tr><th>Drug Name</th><th>Manufacturer</th><th>Expiry Date</th><th>Balance</th></tr>
                        </thead>
                        <tbody>
                            {expiringSoon.map(d => (
                                <tr key={d.id}>
                                    <td style={{ fontWeight: 600, color: 'var(--warn)' }}>{d.name}</td>
                                    <td style={{ color: 'var(--muted)' }}>{d.manufacturer}</td>
                                    <td style={{ color: 'var(--warn)' }}>{d.expiryDate}</td>
                                    <td><span className="badge-status badge-warn"><span className="dot" />{d.balance} remaining</span></td>
                                </tr>
                            ))}
                            {expiringSoon.length === 0 && (
                                <tr><td colSpan="4" className="empty-state">No drugs expiring soon ✓</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default ExpiredDrugs;