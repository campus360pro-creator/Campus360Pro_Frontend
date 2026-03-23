import React, { useState } from 'react';
import { Building2, Settings, ShieldCheck, Cloud, Link as LinkIcon } from 'lucide-react';
import TabBar from './common/TabBar';
import School from './tabs/School';
import Preferences from './tabs/Preferences';
import Security from './tabs/Security';
import Backup from './tabs/Backup';
import Integrations from './tabs/Integrations';
import './style.scss';

const SettingsPage = () => {
    const [activeTab, setActiveTab] = useState('school');

    const tabs = [
        { id: 'school', label: 'School', icon: Building2 },
        { id: 'preferences', label: 'Preferences', icon: Settings },
        { id: 'security', label: 'Security', icon: ShieldCheck },
        { id: 'backup', label: 'Backup', icon: Cloud },
        { id: 'integrations', label: 'Integrations', icon: LinkIcon }
    ];

    return (
        <div className="settings-page">
            <div className="settings-layout-container">
                <div className="settings-header">
                    <h1 className="settings-header__title">Settings</h1>
                    <p className="settings-header__subtitle">Manage system preferences and configurations</p>
                </div>

                <div className="settings-tabs-wrapper">
                    <TabBar activeTab={activeTab} onTabChange={setActiveTab} tabs={tabs} />
                </div>

                <div className="settings-content">
                    <div className="settings-card">
                        {activeTab === 'school' && <School />}
                        {activeTab === 'preferences' && <Preferences />}
                        {activeTab === 'security' && <Security />}
                        {activeTab === 'backup' && <Backup />}
                        {activeTab === 'integrations' && <Integrations />}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;

// import React from 'react'

// export default function Settings() {
//   return (
//     <div>
//       Settings
//     </div>
//   )
// }
