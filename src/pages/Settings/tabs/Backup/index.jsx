import React, { useState } from 'react';
import { Database, Download, Upload, Cloud, AlertTriangle, FileDown } from 'lucide-react';
import './style.scss';

const Backup = () => {
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleAction = (action) => {
        setMessage({ type: 'success', text: `${action} initiated successfully` });
        // In a real app, logic would go here
    };

    return (
        <div className="backup">
            {/* Feedback Message */}
            {message.text && (
                <div className={`message-alert ${message.type}`}>
                    {message.text}
                </div>
            )}

            {/* Section 1: Data Management Header */}
            <div className="section-header">
                <Database size={20} className="section-icon" />
                <h3>Data Management</h3>
            </div>

            <div className="backup__content">
                {/* Subsection: Database Backup */}
                <div className="subsection">
                    <h4>Database Backup</h4>
                    <p className="subsection-desc">
                        Create a complete backup of your school data including students, teachers, fees, and academic records.
                    </p>
                    <div className="button-row">
                        <button className="btn-primary" onClick={() => handleAction('Backup creation')}>
                            <Database size={18} className="btn-icon" />
                            Create New Backup
                        </button>
                        <button className="btn-secondary" onClick={() => handleAction('System restore')}>
                            <Upload size={18} className="btn-icon" />
                            Restore Backup
                        </button>
                    </div>
                </div>

                <div className="separator" />

                {/* Subsection: Data Export */}
                <div className="subsection">
                    <h4>Data Export</h4>
                    <p className="subsection-desc">
                        Export specific data sets for reporting or migration purposes.
                    </p>
                    <div className="export-pills">
                        {['Students', 'Teachers', 'Fees', 'Attendance'].map((item) => (
                            <button key={item} className="pill-btn">
                                <FileDown size={16} />
                                {item}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="separator" />

                {/* Subsection: Maintenance Mode */}
                <div className="subsection">
                    <div className="warning-header">
                        <AlertTriangle size={20} className="warning-icon" />
                        <h4>Maintenance Mode</h4>
                    </div>
                    <p className="subsection-desc">
                        Enable maintenance mode to prevent users from accessing the system during updates or maintenance.
                    </p>
                    <div className="button-row">
                        <button className="btn-primary">
                            Enable Maintenance Mode
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Backup;
