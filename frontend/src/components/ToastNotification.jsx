import React from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

const ToastNotification = ({ toast, onClose }) => {
  if (!toast) return null;

  return (
    <div className="toast-container">
      <div className={`toast ${toast.type === 'error' ? 'toast-error' : 'toast-success'}`}>
        {toast.type === 'error' ? (
          <AlertCircle size={20} color="#ef4444" />
        ) : (
          <CheckCircle size={20} color="#10b981" />
        )}
        <span style={{ flex: 1 }}>{toast.message}</span>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default ToastNotification;
