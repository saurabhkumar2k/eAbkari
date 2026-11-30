import React from 'react';

const ApplicationDocumentsModal = ({
    isOpen,
    onClose,
    apiResponse,
    applicationIdNo,
    baseDocUrl = 'http://localhost:5214/uploads/', // Update this to your backend PDF folder/endpoint
}) => {
    if (!isOpen) return null;

    const documents = apiResponse?.data || [];

    const handleViewDoc = (docUrl) => {
        if (!docUrl) return;
        // Opens the PDF in a new browser tab
        window.open(`${baseDocUrl}${encodeURIComponent(docUrl)}`, '_blank', 'noopener,noreferrer');
    };

    return (
        <div style={styles.overlay} onClick={onClose}>
            <div style={styles.modal} onClick={(e) => e.stopPropagation()}>

                {/* Matching Enhanced Header */}
                <div style={styles.header}>
                    <div style={styles.headerLeft}>
                        <div style={styles.iconBox}>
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
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14 2 14 8 20 8"></polyline>
                                <line x1="16" y1="13" x2="8" y2="13"></line>
                                <line x1="16" y1="17" x2="8" y2="17"></line>
                                <polyline points="10 9 9 9 8 9"></polyline>
                            </svg>
                        </div>

                        <div>
                            <h3 style={styles.title}>Submitted Documents</h3>
                            <div style={styles.idRow}>
                                {applicationIdNo && (
                                    <>
                                        <span style={styles.idLabel}>Application ID:</span>
                                        <span style={styles.idBadge}>{applicationIdNo}</span>
                                    </>
                                )}
                                <span style={styles.countBadge}>
                                    {documents.length} {documents.length === 1 ? 'Document' : 'Documents'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <button
                        style={styles.closeBtn}
                        onClick={onClose}
                        title="Close"
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#f3f4f6';
                            e.currentTarget.style.color = '#111827';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                            e.currentTarget.style.color = '#6b7280';
                        }}
                    >
                        &times;
                    </button>
                </div>

                {/* Body / Document List */}
                <div style={styles.body}>
                    {documents.length === 0 ? (
                        <p style={styles.emptyText}>No documents found for this application.</p>
                    ) : (
                        <div style={styles.docList}>
                            {documents.map((doc, index) => (
                                <div key={`${doc.docID}-${index}`} style={styles.docCard}>
                                    {/* Left: Index & Document Info */}
                                    <div style={styles.docLeft}>
                                        <div style={styles.indexCircle}>{index + 1}</div>

                                        <div style={styles.docInfo}>
                                            <p style={styles.docDesc}>{doc.docDesc}</p>

                                            <div style={styles.metaRow}>
                                                {/* Mandatory / Optional Pill */}
                                                <span
                                                    style={
                                                        doc.isMandatory === 'Y'
                                                            ? styles.mandatoryBadge
                                                            : styles.optionalBadge
                                                    }
                                                >
                                                    {doc.isMandatory === 'Y' ? 'Mandatory' : 'Optional'}
                                                </span>

                                                {/* Submission Date */}
                                                {doc.sDate && <span style={styles.metaText}>{doc.sDate}</span>}

                                                {/* Validity Date (shown when isValid is true & vallidUpto exists) */}
                                                {doc.isValid && doc.vallidUpto && (
                                                    <span style={styles.validBadge}>
                                                        Valid Upto: {doc.vallidUpto}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right: View PDF Button */}
                                    <div style={styles.docRight}>
                                        {doc.docUrl ? (
                                            <button
                                                type="button"
                                                style={styles.viewBtn}
                                                onClick={() => handleViewDoc(doc.docUrl)}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.backgroundColor = '#2563eb';
                                                    e.currentTarget.style.color = '#ffffff';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.backgroundColor = '#eff6ff';
                                                    e.currentTarget.style.color = '#2563eb';
                                                }}
                                            >
                                                <svg
                                                    width="14"
                                                    height="14"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2.2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                                                    <circle cx="12" cy="12" r="3"></circle>
                                                </svg>
                                                <span>View PDF</span>
                                            </button>
                                        ) : (
                                            <span style={styles.noFileText}>Not Uploaded</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div style={styles.footer}>
                    <button style={styles.actionBtn} onClick={onClose}>
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

const styles = {
    overlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.55)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '16px',
    },
    modal: {
        backgroundColor: '#fff',
        borderRadius: '10px',
        width: '100%',
        maxWidth: '720px',
        maxHeight: '85vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.18)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
    },
    header: {
        padding: '18px 22px',
        backgroundColor: '#f8fafc',
        borderBottom: '1px solid #e2e8f0',
        borderTopLeftRadius: '10px',
        borderTopRightRadius: '10px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerLeft: {
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
    },
    iconBox: {
        width: '40px',
        height: '40px',
        borderRadius: '10px',
        backgroundColor: '#eff6ff',
        border: '1px solid #dbeafe',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },
    title: {
        margin: 0,
        fontSize: '1.15rem',
        fontWeight: '700',
        color: '#0f172a',
        letterSpacing: '-0.015em',
        lineHeight: 1.25,
    },
    idRow: {
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '8px',
        marginTop: '4px',
    },
    idLabel: {
        fontSize: '0.8rem',
        color: '#64748b',
        fontWeight: '500',
    },
    idBadge: {
        fontSize: '0.78rem',
        fontWeight: '600',
        color: '#1d4ed8',
        backgroundColor: '#dbeafe',
        padding: '2px 8px',
        borderRadius: '999px',
        fontFamily: 'monospace',
    },
    countBadge: {
        fontSize: '0.75rem',
        fontWeight: '600',
        color: '#475569',
        backgroundColor: '#e2e8f0',
        padding: '2px 8px',
        borderRadius: '999px',
    },
    closeBtn: {
        background: 'transparent',
        border: 'none',
        width: '32px',
        height: '32px',
        borderRadius: '6px',
        fontSize: '1.4rem',
        cursor: 'pointer',
        color: '#6b7280',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.15s ease',
    },
    body: {
        padding: '18px 22px',
        overflowY: 'auto',
        flex: 1,
        backgroundColor: '#ffffff',
    },
    docList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    docCard: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '16px',
        padding: '14px 16px',
        backgroundColor: '#f8fafc',
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
    },
    docLeft: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
        flex: 1,
    },
    indexCircle: {
        width: '26px',
        height: '26px',
        borderRadius: '50%',
        backgroundColor: '#e0e7ff',
        color: '#1d4ed8',
        fontSize: '0.78rem',
        fontWeight: '700',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        marginTop: '2px',
    },
    docInfo: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    docDesc: {
        margin: 0,
        fontSize: '0.9rem',
        fontWeight: '600',
        color: '#1e293b',
        lineHeight: 1.4,
    },
    metaRow: {
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '8px',
    },
    mandatoryBadge: {
        fontSize: '0.72rem',
        fontWeight: '600',
        color: '#b91c1c',
        backgroundColor: '#fee2e2',
        padding: '2px 8px',
        borderRadius: '4px',
    },
    optionalBadge: {
        fontSize: '0.72rem',
        fontWeight: '600',
        color: '#475569',
        backgroundColor: '#e2e8f0',
        padding: '2px 8px',
        borderRadius: '4px',
    },
    metaText: {
        fontSize: '0.78rem',
        color: '#64748b',
    },
    validBadge: {
        fontSize: '0.75rem',
        fontWeight: '600',
        color: '#047857',
        backgroundColor: '#d1fae5',
        padding: '2px 8px',
        borderRadius: '4px',
    },
    docRight: {
        flexShrink: 0,
    },
    viewBtn: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '7px 12px',
        fontSize: '0.82rem',
        fontWeight: '600',
        color: '#2563eb',
        backgroundColor: '#eff6ff',
        border: '1px solid #bfdbfe',
        borderRadius: '6px',
        cursor: 'pointer',
        transition: 'all 0.15s ease',
        whiteSpace: 'nowrap',
    },
    noFileText: {
        fontSize: '0.8rem',
        color: '#94a3b8',
        fontStyle: 'italic',
    },
    footer: {
        padding: '12px 22px',
        backgroundColor: '#f8fafc',
        borderTop: '1px solid #e2e8f0',
        borderBottomLeftRadius: '10px',
        borderBottomRightRadius: '10px',
        display: 'flex',
        justifyContent: 'flex-end',
    },
    actionBtn: {
        backgroundColor: '#2563eb',
        color: '#fff',
        border: 'none',
        padding: '8px 18px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: '500',
        fontSize: '0.9rem',
    },
    emptyText: {
        textAlign: 'center',
        color: '#64748b',
        padding: '24px 0',
    },
};

export default ApplicationDocumentsModal;