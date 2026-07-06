import Icon from './Icons';

function Modal({ title, onClose, children, onSave, saveLabel = "Save" }) {
    return (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className="modal">
                <div className="modal-header">
                    <span className="modal-title">{title}</span>
                    <div className="icon-btn" onClick={onClose}><Icon name="close" size={16} /></div>
                </div>
                <div className="modal-body">{children}</div>
                <div className="modal-footer">
                    <button className="btn-sm btn-outline" onClick={onClose}>Cancel</button>
                    <button className="btn-sm btn-accent" onClick={onSave}>
                        <Icon name="plus" size={14} />{saveLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Modal;