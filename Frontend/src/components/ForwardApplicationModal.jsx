import React from "react";

const ForwardApplicationModal = ({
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
    <div className="forward-modal-overlay" onClick={handleClose}>
      <div
        className="forward-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="forward-modal-header">
          <div className="forward-header-left">
            <div className="forward-icon-box">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2563eb"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </div>

            <div>
              <h3 className="forward-modal-title">Forward Application</h3>
              <div className="forward-id-row">
                <span className="forward-id-label">Application ID:</span>
                <span className="forward-id-badge">{applicationId}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="forward-modal-close"
            title="Close"
            onClick={handleClose}
          >
            &times;
          </button>
        </div>

        {/* Body */}
        <div className="forward-modal-body">
          <div className="forward-info-banner">
            Add forwarding notes or scrutiny observations below. This message
            will be visible to the next reviewing officer.
          </div>

          <div className="forward-field-group">
            <label htmlFor="forwardRemarksInput" className="forward-label">
              Forwarding Remarks <span className="forward-required-star">*</span>
            </label>
            <textarea
              id="forwardRemarksInput"
              className="forward-textarea"
              rows="6"
              placeholder="Enter your forwarding remarks here..."
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
            />
            <div className="forward-char-count">
              {remarks.length} characters
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="forward-modal-footer">
          <button
            type="button"
            className="forward-cancel-btn"
            onClick={handleClose}
          >
            Cancel
          </button>

          <button
            type="button"
            className="forward-submit-btn"
            onClick={onSubmit}
            disabled={!remarks.trim()}
          >
            Forward Application
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForwardApplicationModal;
