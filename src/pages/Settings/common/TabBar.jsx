import React from 'react';
import './style.css'; // We'll create a simple css for it or generic

const TabBar = ({ tabs, activeTab, onTabChange }) => {
    return (
        <div className="tab-bar">
            {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                    <button
                        key={tab.id}
                        className={`tab-item ${isActive ? 'active' : ''}`}
                        onClick={() => onTabChange(tab.id)}
                    >
                        {Icon && <Icon size={18} className="tab-icon" />}
                        <span className="tab-label">{tab.label}</span>
                    </button>
                );
            })}
        </div>
    );
};

export default TabBar;
