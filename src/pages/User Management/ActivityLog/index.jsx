import React from 'react';
import './style.scss';

const MOCK_LOGS = [
    { id: 1, user: 'Sarah Johnson', action: 'User Login', details: 'Successful login from web interface', timestamp: 'Jan 15, 2024, 04:00 PM', ip: '192.168.1.100' },
    { id: 2, user: 'Michael Chen', action: 'Grade Updated', details: 'Updated student grades for Math 101', timestamp: 'Jan 15, 2024, 02:45 PM', ip: '192.168.1.101' },
    { id: 3, user: 'Emily Rodriguez', action: 'Report Generated', details: 'Financial Q4 report generated', timestamp: 'Jan 14, 2024, 10:15 PM', ip: '192.168.1.102' },
    { id: 4, user: 'System Admin', action: 'User Created', details: 'New student account created: David Kim', timestamp: 'Jan 14, 2024, 09:30 AM', ip: '10.0.0.5' },
    { id: 5, user: 'Sarah Johnson', action: 'Permission Change', details: 'Added "View Reports" permission to Teachers', timestamp: 'Jan 13, 2024, 11:20 AM', ip: '192.168.1.100' },
    { id: 6, user: 'Jessica Lee', action: 'Password Reset', details: 'Requested password reset link', timestamp: 'Jan 12, 2024, 06:20 PM', ip: '192.168.1.105' },
    { id: 7, user: 'David Kim', action: 'Profile Updated', details: 'Updated emergency contact information', timestamp: 'Jan 12, 2024, 09:30 AM', ip: '192.168.1.110' },
];

const ActivityLog = () => {
    return (
        <div className="activity-log-card">
            <div className="activity-log-header">
                <h3 className="activity-log-title">Activity Log</h3>
                <p className="activity-log-subtitle">Track user activities and system events for audit purposes.</p>
            </div>

            <div className="activity-table-container">
                <table className="activity-table">
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Action</th>
                            <th>Details</th>
                            <th>Timestamp</th>
                            <th>IP Address</th>
                        </tr>
                    </thead>
                    <tbody>
                        {MOCK_LOGS.map(log => (
                            <tr key={log.id}>
                                <td className="font-medium">{log.user}</td>
                                <td><span className="action-badge">{log.action}</span></td>
                                <td className="text-muted">{log.details}</td>
                                <td>{log.timestamp}</td>
                                <td className="text-muted">{log.ip}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ActivityLog;
