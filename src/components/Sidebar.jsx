import Icon from "./Icons";

function Sidebar({ page, setPage, user, onLogout, alertCount, isOpen, setIsOpen }) {
    const navItems = [
        { id: "dashboard", label: "Dashboard", icon: "dashboard" },
        { id: "inventory", label: "Drug Inventory", icon: "pill" },
        { id: "procurement", label: "Procurement", icon: "cart" },
        { id: "distribution", label: "Distribution", icon: "truck" },
        { id: "patients", label: "Patients", icon: "users" },
        { id: "expired", label: "Expiry Monitor", icon: "alert", badge: alertCount > 0 ? alertCount : null },
    ];

    return (
        <>
            {/* Hamburger - only show when sidebar is CLOSED */}
            {!isOpen && (
                <button className="hamburger" onClick={() => setIsOpen(true)}>
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            )}

            {/* Overlay */}
            {isOpen && (
                <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />
            )}

            {/* Sidebar - only the aside slides in and out */}
            <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
                <div className="sidebar-logo">
                    <div className="logo-row">
                        <div className="logo-icon"><Icon name="pill" size={18} /></div>
                        <h2>PharmTrack <span>UNTH System</span></h2>
                    </div>
                    {/* Close button INSIDE the aside */}
                    <button className="sidebar-close" onClick={() => setIsOpen(false)}>✕</button>
                </div>

                <nav className="nav">
                    <div className="nav-label">Navigation</div>
                    {navItems.map(item => (
                        <div
                            key={item.id}
                            className={`nav-item ${page === item.id ? "active" : ""}`}
                            onClick={() => { setPage(item.id); setIsOpen(false); }}
                        >
                            <Icon name={item.icon} size={16} />
                            {item.label}
                            {item.badge && <span className="badge">{item.badge}</span>}
                        </div>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <div className="user-chip">
                        <div className="avatar">{user.username[0].toUpperCase()}</div>
                        <div className="user-info">
                            <div className="user-name">{user.username}</div>
                            <div className="user-role">{user.role}</div>
                        </div>
                    </div>
                    <button className="logout-btn" onClick={onLogout}>
                        <Icon name="logout" size={14} /> Sign Out
                    </button>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;