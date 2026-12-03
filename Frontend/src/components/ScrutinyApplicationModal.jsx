
import React from "react";

const ScrutinyApplicationModal = ({
  showScrutinyPopup,
  setShowScrutinyPopup,
  selectedApplication,
  scrutinyLoading,
  scrutinyError,
  scrutinyDocuments,
  setScrutinyDocuments,
  remarksInputRefs,
  applicationComplete,
  setApplicationComplete,
  handleSubmitScruiny,
}) => {
  if (!showScrutinyPopup) return null;

  return (
    <div
      className="scrutiny-modal-overlay"
      onClick={() => setShowScrutinyPopup(false)}
    >
      <div
        className="scrutiny-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="scrutiny-modal-header">
          <div className="scrutiny-header-left">
            <div className="scrutiny-icon-box">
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
                <path d="M9 11l3 3L22 4"></path>
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
              </svg>
            </div>

            <div>
              <h3 className="scrutiny-modal-title">
                Application Scrutiny
              </h3>

              <div className="scrutiny-id-row">
                <span className="scrutiny-id-label">
                  Application ID:
                </span>

                <span className="scrutiny-id-badge">
                  {selectedApplication?.ApplicationIdNo ??
                    selectedApplication?.applicationIdNo ??
                    "N/A"}
                </span>

                {!scrutinyLoading && scrutinyDocuments.length > 0 && (
                  <span className="scrutiny-count-badge">
                    {scrutinyDocuments.length} Documents
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            className="scrutiny-modal-close"
            title="Close"
            onClick={() => setShowScrutinyPopup(false)}
          >
            &times;
          </button>
        </div>

        {/* Body */}
        <div className="scrutiny-modal-body">
          <div className="scrutiny-table-wrapper">
            <table className="scrutiny-modern-table">
              <colgroup>
                <col style={{ width: "6%" }} />
                <col style={{ width: "33%" }} />
                <col style={{ width: "10%" }} />
                <col style={{ width: "14%" }} />
                <col style={{ width: "9%" }} />
                <col style={{ width: "11%" }} />
                <col style={{ width: "17%" }} />
              </colgroup>

              <thead>
                <tr>
                  <th>Sl No.</th>
                  <th>Personal / Site Documents</th>
                  <th>Uploaded</th>
                  <th>Document Type</th>
                  <th>File</th>
                  <th>Valid</th>
                  <th>Remarks</th>
                </tr>
              </thead>

              <tbody>
                {scrutinyLoading ? (
                  <tr>
                    <td colSpan="7" className="scrutiny-state-cell">
                      Loading scrutiny documents...
                    </td>
                  </tr>
                ) : scrutinyError ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="scrutiny-state-cell scrutiny-error-text"
                    >
                      {scrutinyError}
                    </td>
                  </tr>
                ) : scrutinyDocuments.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="scrutiny-state-cell">
                      No documents found.
                    </td>
                  </tr>
                ) : (
                  scrutinyDocuments.map((row, index) => (
                    <tr key={`${row.docId}-${index}`}>
                      <td className="scrutiny-slno">
                        {index + 1}
                      </td>

                      <td className="scrutiny-doc-name">
                        {row.docDesc}
                      </td>

                      <td>
                        <span
                          className={
                            row.uploadStatus === "Y"
                              ? "scrutiny-status-yes"
                              : "scrutiny-status-no"
                          }
                        >
                          {row.uploadStatus === "Y"
                            ? "Yes"
                            : row.uploadStatus || "No"}
                        </span>
                      </td>

                      <td>
                        <span className="scrutiny-type-badge">
                          {row.document === "A"
                            ? "Personal Documents"
                            : row.document === "S"
                              ? "Site Documents"
                              : row.document}
                        </span>
                      </td>

                      <td>
                        {row.docUrl ? (
                          <a
                            href={row.docUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="scrutiny-view-link"
                          >
                            View
                          </a>
                        ) : (
                          <span className="scrutiny-no-file">-</span>
                        )}
                      </td>

                      <td>
                        <div className="scrutiny-radio-stack">
                          <label className="scrutiny-radio-label">
                            <input
                              type="radio"
                              name={`valid-${index}`}
                              value="Y"
                              checked={row.isValid === "Y"}
                              onChange={() => {
                                setScrutinyDocuments((prev) =>
                                  prev.map((item, i) =>
                                    i === index
                                      ? { ...item, isValid: "Y" }
                                      : item
                                  )
                                );
                              }}
                            />
                            <span>Yes</span>
                          </label>

                          <label className="scrutiny-radio-label">
                            <input
                              type="radio"
                              name={`valid-${index}`}
                              value="N"
                              checked={row.isValid === "N"}
                              onChange={() => {
                                setScrutinyDocuments((prev) =>
                                  prev.map((item, i) =>
                                    i === index
                                      ? { ...item, isValid: "N" }
                                      : item
                                  )
                                );
                              }}
                            />
                            <span>No</span>
                          </label>
                        </div>
                      </td>

                      <td>
                        <input
                          type="text"
                          className="scrutiny-remarks-input"
                          placeholder="Enter remarks..."
                          value={row.remarks || ""}
                          ref={(el) => {
                            remarksInputRefs.current[row.docId] = el;
                          }}
                          onChange={(e) => {
                            setScrutinyDocuments((prev) =>
                              prev.map((item, i) =>
                                i === index
                                  ? {
                                      ...item,
                                      remarks: e.target.value,
                                    }
                                  : item
                              )
                            );
                          }}
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="scrutiny-modal-footer">
          <div className="scrutiny-complete-box">
            <span className="scrutiny-complete-question">
              Whether Application is Complete?{" "}
              <span className="scrutiny-req">*</span>
            </span>

            <div className="scrutiny-complete-options">
              <label className="scrutiny-radio-pill">
                <input
                  type="radio"
                  name="applicationComplete"
                  value="Y"
                  checked={applicationComplete === "Y"}
                  onChange={(e) =>
                    setApplicationComplete(e.target.value)
                  }
                />
                <span>Yes</span>
              </label>

              <label className="scrutiny-radio-pill">
                <input
                  type="radio"
                  name="applicationComplete"
                  value="N"
                  checked={applicationComplete === "N"}
                  onChange={(e) =>
                    setApplicationComplete(e.target.value)
                  }
                />
                <span>No</span>
              </label>
            </div>
          </div>

          <div className="scrutiny-footer-actions">
            <button
              type="button"
              className="scrutiny-cancel-btn"
              onClick={() => setShowScrutinyPopup(false)}
            >
              Cancel
            </button>

            <button
              type="button"
              className="scrutiny-submit-btn"
              onClick={handleSubmitScruiny}
            >
              Submit Scrutiny
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScrutinyApplicationModal;
