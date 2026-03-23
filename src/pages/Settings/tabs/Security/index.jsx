import React, { useState } from 'react';
import { Lock, Eye, EyeOff, Save } from 'lucide-react';
import './style.scss';

const Security = () => {
    // Password State
    const [passwords, setPasswords] = useState({
        current: '',
        new: '',
        confirm: ''
    });

    const [visibility, setVisibility] = useState({
        current: false,
        new: false,
        confirm: false
    });

    // Settings State
    const [twoFactor, setTwoFactor] = useState(false);
    const [sessionTimeout, setSessionTimeout] = useState('1 hour');
    const [maxAttempts, setMaxAttempts] = useState('3 attempts');

    const handlePasswordChange = (e) => {
        const { name, value } = e.target;
        setPasswords(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const toggleVisibility = (field) => {
        setVisibility(prev => ({
            ...prev,
            [field]: !prev[field]
        }));
    };

    // Validation State
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleUpdate = () => {
        // Reset message
        setMessage({ type: '', text: '' });

        // 1. Check if Current Password is correct (Simulated literal check)
        if (passwords.current !== '123456') {
            setMessage({ type: 'error', text: 'Current password is wrong' });
            return;
        }

        // 2. Check if New Password is empty
        if (!passwords.new) {
            setMessage({ type: 'error', text: 'Please enter a new password' });
            return;
        }

        // 3. Check if New and Confirm match
        if (passwords.new !== passwords.confirm) {
            setMessage({ type: 'error', text: 'Passwords do not match' });
            return;
        }

        // Success
        setMessage({ type: 'success', text: 'Successful' });
    };

    return (
        <div className="security">
            {/* Feedback Message */}
            {message.text && (
                <div className={`message-alert ${message.type}`}>
                    {message.text}
                </div>
            )}

            {/* Section 1: Password & Authentication */}
            <div className="security__section">
                <div className="section-header">
                    <Lock size={20} className="section-icon" />
                    <h3>Password & Authentication</h3>
                </div>

                <div className="security__content">
                    <div className="password-grid">
                        {/* Current Password */}
                        <div className="form-group">
                            <label>Current Password</label>
                            <div className="password-input-wrapper">
                                <input
                                    type={visibility.current ? 'text' : 'password'}
                                    name="current"
                                    value={passwords.current}
                                    onChange={handlePasswordChange}
                                    placeholder=""
                                />
                                <button
                                    type="button"
                                    className="visibility-toggle"
                                    onClick={() => toggleVisibility('current')}
                                >
                                    {visibility.current ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* New Password */}
                        <div className="form-group">
                            <label>New Password</label>
                            <div className="password-input-wrapper">
                                <input
                                    type={visibility.new ? 'text' : 'password'}
                                    name="new"
                                    value={passwords.new}
                                    onChange={handlePasswordChange}
                                    placeholder=""
                                />
                                <button
                                    type="button"
                                    className="visibility-toggle"
                                    onClick={() => toggleVisibility('new')}
                                >
                                    {visibility.new ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password */}
                        <div className="form-group">
                            <label>Confirm New Password</label>
                            <div className="password-input-wrapper">
                                <input
                                    type={visibility.confirm ? 'text' : 'password'}
                                    name="confirm"
                                    value={passwords.confirm}
                                    onChange={handlePasswordChange}
                                    placeholder=""
                                />
                                <button
                                    type="button"
                                    className="visibility-toggle"
                                    onClick={() => toggleVisibility('confirm')}
                                >
                                    {visibility.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="separator" />

            {/* Section 2: Two-Factor Authentication */}
            <div className="security__section">
                <div className="toggle-row">
                    <div className="toggle-info">
                        <span className="toggle-label-bold">Two-Factor Authentication</span>
                        <span className="toggle-desc">Add an extra layer of security to your account</span>
                    </div>
                    <label className="toggle-switch">
                        <input
                            type="checkbox"
                            checked={twoFactor}
                            onChange={() => setTwoFactor(!twoFactor)}
                        />
                        <span className="slider round"></span>
                    </label>
                </div>
            </div>

            <div className="separator" />

            {/* Section 3: Login Settings */}
            <div className="security__section">
                <div className="options-grid">
                    <div className="form-group">
                        <label>Session Timeout (minutes)</label>
                        <select
                            value={sessionTimeout}
                            onChange={(e) => setSessionTimeout(e.target.value)}
                        >
                            <option value="15 minutes">15 minutes</option>
                            <option value="30 minutes">30 minutes</option>
                            <option value="1 hour">1 hour</option>
                            <option value="2 hours">2 hours</option>
                            <option value="4 hours">4 hours</option>
                            <option value="Never">Never</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Max Login Attempts</label>
                        <select
                            value={maxAttempts}
                            onChange={(e) => setMaxAttempts(e.target.value)}
                        >
                            <option value="3 attempts">3 attempts</option>
                            <option value="5 attempts">5 attempts</option>
                            <option value="10 attempts">10 attempts</option>
                            <option value="Unlimited">Unlimited</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="separator" />

            {/* Footer */}
            <div className="security__footer">
                <button className="btn-save" onClick={handleUpdate}>
                    <Save size={18} />
                    Update Security Settings
                </button>
            </div>
        </div>
    );
};

export default Security;
