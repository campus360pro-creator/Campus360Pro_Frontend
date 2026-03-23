import React, { useState } from 'react';
import { Settings, Bell, Save } from 'lucide-react';
import './style.scss';

const Preferences = () => {
    // 1. Section: Display & Language State
    const [darkMode, setDarkMode] = useState(false);
    const [language, setLanguage] = useState('English');
    const [dateFormat, setDateFormat] = useState('DD/MM/YYYY');

    // 2. Section: Notification Preferences State
    const [notifications, setNotifications] = useState({
        email: true,
        sms: true,
        push: false,
        fee: true,
        attendance: true,
        exam: true
    });
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleNotificationChange = (key) => {
        setNotifications(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const handleSave = () => {
        // Save logic here
        setMessage({ type: 'success', text: 'Preferences saved successfully' });
    };

    return (
        <div className="preferences">
            {/* Feedback Message */}
            {message.text && (
                <div className={`message-alert ${message.type}`}>
                    {message.text}
                </div>
            )}

            {/* Section 1: Display & Language */}
            <div className="preferences__section">
                <div className="section-header">
                    <Settings size={20} className="section-icon" />
                    <h3>Display & Language</h3>
                </div>

                <div className="preferences__content">
                    {/* Dark Mode Toggle */}
                    <div className="toggle-row">
                        <div className="toggle-info">
                            <span className="toggle-label">Dark Mode</span>
                            <span className="toggle-desc">Switch between light and dark themes</span>
                        </div>
                        <label className="toggle-switch">
                            <input
                                type="checkbox"
                                checked={darkMode}
                                onChange={() => setDarkMode(!darkMode)}
                            />
                            <span className="slider round"></span>
                        </label>
                    </div>

                    {/* Language & Date Format Grid */}
                    <div className="options-grid">
                        <div className="form-group">
                            <label>Language</label>
                            <select
                                value={language}
                                onChange={(e) => setLanguage(e.target.value)}
                            >
                                <option value="English">English</option>
                                <option value="Hindi">Hindi</option>
                                <option value="Spanish">Spanish</option>
                                <option value="French">French</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Date Format</label>
                            <select
                                value={dateFormat}
                                onChange={(e) => setDateFormat(e.target.value)}
                            >
                                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div className="separator" />

            {/* Section 2: Notification Preferences */}
            <div className="preferences__section">
                <div className="section-header">
                    <Bell size={20} className="section-icon" />
                    <h3>Notification Preferences</h3>
                </div>

                <div className="preferences__content">
                    {/* Notification Toggles List */}
                    {[
                        { key: 'email', label: 'Email', desc: 'Receive notifications via email' },
                        { key: 'sms', label: 'SMS', desc: 'Receive SMS notifications' },
                        { key: 'push', label: 'Push', desc: 'Browser push notifications' },
                        { key: 'fee', label: 'Fee Reminders', desc: 'Fee payment reminders' },
                        { key: 'attendance', label: 'Attendance Alerts', desc: 'Daily attendance alerts' },
                        { key: 'exam', label: 'Exam Notifications', desc: 'Exam and result notifications' }
                    ].map((item) => (
                        <div className="toggle-row" key={item.key}>
                            <div className="toggle-info">
                                <span className="toggle-label">{item.label}</span>
                                <span className="toggle-desc">{item.desc}</span>
                            </div>
                            <label className="toggle-switch">
                                <input
                                    type="checkbox"
                                    checked={notifications[item.key]}
                                    onChange={() => handleNotificationToggle(item.key)}
                                />
                                <span className="slider round"></span>
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            <div className="separator" />

            {/* Save Button */}
            <div className="preferences__footer">
                <button className="btn-save" onClick={handleSave}>
                    <Save size={18} />
                    Save Preferences
                </button>
            </div>
        </div>
    );
};

export default Preferences;
