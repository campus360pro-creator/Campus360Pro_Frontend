import React, { useState } from 'react';
import { Smartphone, Mail, CreditCard, Save, Eye, EyeOff } from 'lucide-react';
import './style.scss';

const Integrations = () => {
    // State for all fields - initialized empty as requested
    const [formData, setFormData] = useState({
        // SMS
        smsProvider: '',
        smsApiKey: '',
        // Email
        emailProvider: '',
        emailPort: '',
        emailPassword: '',
        emailHost: '',
        emailUsername: '',
        // Payment
        paymentProvider: '',
        paymentApiKey: '',
        paymentSecretKey: ''
    });
    const [message, setMessage] = useState({ type: '', text: '' });

    // Password visibility state
    const [showEmailPassword, setShowEmailPassword] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSave = () => {
        // Save logic here
        setMessage({ type: 'success', text: 'Integration settings saved successfully' });
    };

    // Generic test handler
    const handleTest = (type) => {
        // Test connection logic
        setMessage({ type: 'success', text: `${type} connection test successful` });
    };

    return (
        <div className="integrations">
            {/* Feedback Message */}
            {message.text && (
                <div className={`message-alert ${message.type}`}>
                    {message.text}
                </div>
            )}


            {/* Section 1: SMS Gateway */}
            <div className="integrations__section">
                <div className="section-header">
                    <Smartphone size={20} className="section-icon" />
                    <h3>SMS Gateway</h3>
                </div>

                <div className="integrations__content">
                    <div className="form-group">
                        <label>SMS Provider</label>
                        <select
                            name="smsProvider"
                            value={formData.smsProvider}
                            onChange={handleChange}
                            className={!formData.smsProvider ? 'placeholder-select' : ''}
                        >
                            <option value="" disabled>Select provider</option>
                            <option value="Twilio">Twilio</option>
                            <option value="Nexmo">Nexmo</option>
                            <option value="MSG91">MSG91</option>
                            <option value="TextLocal">TextLocal</option>
                            <option value="Others">Others</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>API Key</label>
                        <input
                            type="text"
                            name="smsApiKey"
                            value={formData.smsApiKey}
                            onChange={handleChange}
                            placeholder="Enter your SMS API key"
                        />
                    </div>

                    <button className="btn-test" onClick={() => handleTest('SMS')}>
                        Test SMS Connection
                    </button>
                </div>
            </div>

            <div className="separator" />

            {/* Section 2: Email Configuration */}
            <div className="integrations__section">
                <div className="section-header">
                    <Mail size={20} className="section-icon" />
                    <h3>Email Configuration</h3>
                </div>

                <div className="integrations__content">
                    <div className="integrations__grid">
                        {/* Left Column */}
                        <div className="grid-column">
                            <div className="form-group">
                                <label>Email Provider</label>
                                <select
                                    name="emailProvider"
                                    value={formData.emailProvider}
                                    onChange={handleChange}
                                    className={!formData.emailProvider ? 'placeholder-select' : ''}
                                >
                                    <option value="" disabled>Select provider</option>
                                    <option value="Gmail">Gmail</option>
                                    <option value="Outlook">Outlook</option>
                                    <option value="SendGrid">SendGrid</option>
                                    <option value="Mailgun">Mailgun</option>
                                    <option value="Custom SMTP">Custom SMTP</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Port</label>
                                <input
                                    type="text"
                                    name="emailPort"
                                    value={formData.emailPort}
                                    onChange={handleChange}
                                    placeholder="e.g. 587"
                                />
                            </div>

                            <div className="form-group">
                                <label>Password</label>
                                <div className="password-input-wrapper">
                                    <input
                                        type={showEmailPassword ? 'text' : 'password'}
                                        name="emailPassword"
                                        value={formData.emailPassword}
                                        onChange={handleChange}
                                        placeholder="Enter password"
                                    />
                                    <button
                                        type="button"
                                        className="visibility-toggle"
                                        onClick={() => setShowEmailPassword(!showEmailPassword)}
                                    >
                                        {showEmailPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="grid-column">
                            <div className="form-group">
                                <label>SMTP Host</label>
                                <input
                                    type="text"
                                    name="emailHost"
                                    value={formData.emailHost}
                                    onChange={handleChange}
                                    placeholder="e.g. smtp.gmail.com"
                                />
                            </div>

                            <div className="form-group">
                                <label>Username</label>
                                <input
                                    type="text"
                                    name="emailUsername"
                                    value={formData.emailUsername}
                                    onChange={handleChange}
                                    placeholder="Enter username or email"
                                />
                            </div>
                        </div>
                    </div>

                    <button className="btn-test" onClick={() => handleTest('Email')}>
                        Test Email Connection
                    </button>
                </div>
            </div>

            <div className="separator" />

            {/* Section 3: Payment Gateway */}
            <div className="integrations__section">
                <div className="section-header">
                    <CreditCard size={20} className="section-icon" />
                    <h3>Payment Gateway</h3>
                </div>

                <div className="integrations__content">
                    <div className="form-group">
                        <label>Payment Provider</label>
                        <select
                            name="paymentProvider"
                            value={formData.paymentProvider}
                            onChange={handleChange}
                            className={!formData.paymentProvider ? 'placeholder-select' : ''}
                        >
                            <option value="" disabled>Select provider</option>
                            <option value="Razorpay">Razorpay</option>
                            <option value="Stripe">Stripe</option>
                            <option value="PayPal">PayPal</option>
                            <option value="Paytm">Paytm</option>
                            <option value="CCAvenue">CCAvenue</option>
                        </select>
                    </div>

                    <div className="integrations__grid">
                        <div className="form-group">
                            <label>API Key</label>
                            <input
                                type="text"
                                name="paymentApiKey"
                                value={formData.paymentApiKey}
                                onChange={handleChange}
                                placeholder="Enter API key"
                            />
                        </div>

                        <div className="form-group">
                            <label>Secret Key</label>
                            <input
                                type="text"
                                name="paymentSecretKey"
                                value={formData.paymentSecretKey}
                                onChange={handleChange}
                                placeholder="Enter secret key"
                            />
                        </div>
                    </div>

                    <button className="btn-test" onClick={() => handleTest('Payment')}>
                        Test Payment Gateway
                    </button>
                </div>
            </div>

            {/* Save Button */}
            <div className="integrations__footer">
                <button className="btn-save" onClick={handleSave}>
                    <Save size={18} />
                    Save All Integration Settings
                </button>
            </div>
        </div>
    );
};

export default Integrations;
