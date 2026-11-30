import React from 'react';

const ApplicationFlowModal = ({ isOpen, onClose, apiResponse, applicationIdNo }) => {
    if (!isOpen) return null;

    const flowData = apiResponse?.data || [];

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        });
    };

    return (
        <div style={styles.overlay} onClick={onClose}>
            <div style={styles.modal} onClick={(e) => e.stopPropagation()}>

                {/* Header with applicationIdNo badge */}
                <div style={styles.header}>
                    <div>
                        <h3 style={styles.title}>Life Cycle</h3>
                        {applicationIdNo && (
                            <span style={styles.subTitle}>
                                Application ID: <strong>{applicationIdNo}</strong>
                            </span>
                        )}
                    </div>
                    <button style={styles.closeBtn} onClick={onClose}>
                        &times;
                    </button>
                </div>

                {/* Body / Timeline */}
                <div style={styles.body}>
                    {flowData.length === 0 ? (
                        <p style={styles.emptyText}>No application history found.</p>
                    ) : (
                        <div style={styles.timeline}>
                            {flowData.map((item, index) => (
                                <div key={index} style={styles.timelineItem}>
                                    <div style={styles.markerContainer}>
                                        <div style={styles.dot}>{index + 1}</div>
                                        {index !== flowData.length - 1 && <div style={styles.line} />}
                                    </div>

                                    <div style={styles.card}>
                                        <div style={styles.cardHeader}>
                                            <span style={styles.remarks}>{item.transactionRemarks}</span>
                                            <span style={styles.date}>{formatDate(item.transactionDate)}</span>
                                        </div>
                                        <div style={styles.cardDetails}>
                                            <span><strong>From:</strong> {item.senderUserID}</span>
                                            <span style={styles.arrow}>&rarr;</span>
                                            <span><strong>To:</strong> {item.receiverUserID}</span>
                                        </div>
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
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '16px',
    },
    modal: {
        backgroundColor: '#fff',
        borderRadius: '8px',
        width: '100%',
        maxWidth: '550px',
        maxHeight: '85vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
    },
    header: {
        padding: '16px 20px',
        borderBottom: '1px solid #e5e7eb',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    title: {
        margin: 0,
        fontSize: '1.15rem',
        fontWeight: '700',
        color: '#0f172a',
        letterSpacing: '-0.015em',
        lineHeight: 1.25,
    },
    subTitle: {
        display: 'inline-block',
        marginTop: '4px',
        fontSize: '0.85rem',
        color: '#4b5563',
        backgroundColor: '#f3f4f6',
        padding: '2px 8px',
        borderRadius: '4px',
    },
    closeBtn: {
        background: 'none',
        border: 'none',
        fontSize: '1.5rem',
        cursor: 'pointer',
        color: '#6b7280',
        lineHeight: 1,
    },
    body: {
        padding: '20px',
        overflowY: 'auto',
        flex: 1,
    },
    timeline: {
        display: 'flex',
        flexDirection: 'column',
    },
    timelineItem: {
        display: 'flex',
        gap: '14px',
    },
    markerContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    dot: {
        width: '26px',
        height: '26px',
        borderRadius: '50%',
        backgroundColor: '#2563eb',
        color: '#fff',
        fontSize: '0.8rem',
        fontWeight: 'bold',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
    },
    line: {
        width: '2px',
        flex: 1,
        backgroundColor: '#d1d5db',
        margin: '4px 0',
    },
    card: {
        backgroundColor: '#f9fafb',
        border: '1px solid #e5e7eb',
        borderRadius: '6px',
        padding: '12px 14px',
        marginBottom: '16px',
        flex: 1,
    },
    cardHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: '8px',
        marginBottom: '6px',
    },
    remarks: {
        fontWeight: '600',
        color: '#1f2937',
        fontSize: '0.95rem',
    },
    date: {
        fontSize: '0.8rem',
        color: '#6b7280',
        whiteSpace: 'nowrap',
    },
    cardDetails: {
        fontSize: '0.85rem',
        color: '#4b5563',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    arrow: {
        color: '#2563eb',
        fontWeight: 'bold',
    },
    footer: {
        padding: '12px 20px',
        borderTop: '1px solid #e5e7eb',
        display: 'flex',
        justifyContent: 'flex-end',
    },
    actionBtn: {
        backgroundColor: '#2563eb',
        color: '#fff',
        border: 'none',
        padding: '8px 16px',
        borderRadius: '6px',
        cursor: 'pointer',
        fontWeight: '500',
    },
    emptyText: {
        textAlign: 'center',
        color: '#6b7280',
    },
};

export default ApplicationFlowModal;
