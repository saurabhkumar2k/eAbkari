import React from "react";

const RejectApplicationModal = ({
  isOpen,
  onClose,
  application,
  remarks,
  setRemarks,
  onSubmit,
}) => {
  if (!isOpen) return null;

  const handleClose = () => {
    setRemarks("");
    onClose();
  };

  const applicationId =
    application?.ApplicationIdNo ?? application?.applicationIdNo ?? "N/A";

  return (
    <div className="reject-modal-overlay" onClick={handleClose}>
      <div
        className="reject-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="reject-modal-header">
          <div className="reject-header-left">
            <div className="reject-icon-box">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#dc2626"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="15" y1="9" x2="9" y2="15"></line>
                <line x1="9" y1="9" x2="15" y2="15"></line>
              </svg>
            </div>
            <div>
              <h3 className="reject-modal-title">Reject Application</h3>
              <div className="reject-id-row">
                <span className="reject-id-label">Application ID:</span>
                <span className="reject-id-badge">{applicationId}</span>
              </div>
            </div>
          </div>
          <button
            type="button"
            className="reject-modal-close"
            title="Close"
            onClick={handleClose}
          >
            &times;
          </button>
        </div>

        {/* Body */}
        <div className="reject-modal-body">
          <div className="reject-warning-banner">
            Please provide a clear reason for rejecting this application. This
            remark will be recorded in the application history.
          </div>
          <div className="reject-field-group">
            <label htmlFor="rejectRemarksInput" className="reject-label">
              Rejection Remarks <span className="required-star">*</span>
            </label>
            <textarea
              id="rejectRemarksInput"
              className="reject-textarea"
              rows="6"
              placeholder="Enter detailed reason for rejection..."
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
            />
            <div className="reject-char-count">
              {remarks.length} characters
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="reject-modal-footer">
          <button
            type="button"
            className="reject-cancel-btn"
            onClick={handleClose}
          >
            Cancel
          </button>
          <button
            type="button"
            className="reject-submit-btn"
            onClick={onSubmit}
            disabled={!remarks.trim()}
          >
            Reject Application
          </button>
        </div>
      </div>
    </div>
  );
};

export default RejectApplicationModal;
