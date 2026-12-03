import React from "react";

const SendBackApplicationModal = ({
  isOpen,
  onClose,
  application,
  sendBackType,
  setSendBackType,
  remarks,
  setRemarks,
  isSendingBack,
  onSubmit,
}) => {
  if (!isOpen) return null;

  const handleClose = () => {
    if (isSendingBack) return;
    setRemarks("");
    setSendBackType("0");
    onClose();
  };

  const applicationId =
    application?.ApplicationIdNo ?? application?.applicationIdNo ?? "N/A";

  return (
    <div className="sendback-modal-overlay" onClick={handleClose}>
      <div
        className="sendback-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sendback-modal-header">
          <div className="sendback-header-left">
            <div className="sendback-icon-box">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#d97706"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 14 4 9 9 4"></polyline>
                <path d="M20 20v-7a4 4 0 0 0-4-4H4"></path>
              </svg>
            </div>

            <div>
              <h3 className="sendback-modal-title">Send Back Application</h3>
              <div className="sendback-id-row">
                <span className="sendback-id-label">Application ID:</span>
                <span className="sendback-id-badge">{applicationId}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="sendback-modal-close"
            title="Close"
            disabled={isSendingBack}
            onClick={handleClose}
          >
            &times;
          </button>
        </div>

        {/* Body */}
        <div className="sendback-modal-body">
          <div className="sendback-info-banner">
            Select the target recipient and specify the corrections or
            clarifications required before resubmission.
          </div>

          {/* Send Back To Dropdown */}
          <div className="sendback-field-group">
            <label htmlFor="sendBackTypeSelect" className="sendback-label">
              Send Back To <span className="sendback-required-star">*</span>
            </label>
            <select
              id="sendBackTypeSelect"
              className="sendback-select"
              value={sendBackType}
              onChange={(e) => setSendBackType(e.target.value)}
              disabled={isSendingBack}
            >
              <option value="0">Default</option>
              <option value="1">Applicant</option>
            </select>
          </div>

          {/* Remarks Textarea */}
          <div className="sendback-field-group">
            <label htmlFor="sendBackRemarksInput" className="sendback-label">
              Send Back Remarks <span className="sendback-required-star">*</span>
            </label>
            <textarea
              id="sendBackRemarksInput"
              className="sendback-textarea"
              rows="6"
              placeholder="Enter reason for sending back the application..."
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              disabled={isSendingBack}
            />
            <div className="sendback-char-count">
              {remarks.length} characters
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sendback-modal-footer">
          <button
            type="button"
            className="sendback-cancel-btn"
            disabled={isSendingBack}
            onClick={handleClose}
          >
            Cancel
          </button>

          <button
            type="button"
            className="sendback-submit-btn"
            onClick={onSubmit}
            disabled={isSendingBack || !remarks.trim()}
          >
            {isSendingBack ? "Sending..." : "Send Back Application"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SendBackApplicationModal;
