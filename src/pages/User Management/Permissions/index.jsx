import React, { useState } from 'react';
import './style.scss';

const PERMISSION_GROUPS = [
    {
        id: 'user_mgmt',
        title: 'User Management',
        permissions: [
            { id: 'view_users', label: 'View Users', desc: 'Can view user profiles' },
            { id: 'create_users', label: 'Create Users', desc: 'Can create new users' },
            { id: 'edit_users', label: 'Edit Users', desc: 'Can modify user profiles' },
            { id: 'delete_users', label: 'Delete Users', desc: 'Can remove users' }
        ]
    },
    {
        id: 'role_mgmt',
        title: 'Role Management',
        permissions: [
            { id: 'manage_roles', label: 'Manage Roles', desc: 'Can assign and modify roles' }
        ]
    },
    {
        id: 'finance',
        title: 'Finance',
        permissions: [
            { id: 'view_finances', label: 'View Finances', desc: 'Can view financial data' },
            { id: 'manage_finances', label: 'Manage Finances', desc: 'Can modify financial data' }
        ]
    },
    {
        id: 'academic',
        title: 'Academic',
        permissions: [
            { id: 'view_academic', label: 'View Academic Data', desc: 'Can view academic records' },
            { id: 'manage_academic', label: 'Manage Academic Data', desc: 'Can modify academic records' }
        ]
    }
];

const Permissions = () => {
    // Initial state: all unchecked by default
    const [permissions, setPermissions] = useState({});

    const togglePermission = (id) => {
        setPermissions(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    return (
        <div className="permissions-container">
            <div className="permissions-header">
                <h3 className="permissions-title">Role Permissions</h3>
                <p className="permissions-subtitle">Manage permissions for different user roles in your organization.</p>
            </div>

            <div className="permissions-content">
                {PERMISSION_GROUPS.map(group => (
                    <div key={group.id} className="permission-group">
                        <h4 className="group-title">{group.title}</h4>
                        <div className="permission-grid">
                            {group.permissions.map(perm => (
                                <div
                                    key={perm.id}
                                    className={`permission-card ${permissions[perm.id] ? 'permission-card--active' : ''}`}
                                    onClick={() => togglePermission(perm.id)}
                                >
                                    <div className="checkbox-wrapper">
                                        <input
                                            type="checkbox"
                                            checked={!!permissions[perm.id]}
                                            readOnly // Controlled by card click
                                        />
                                    </div>
                                    <div className="permission-info">
                                        <span className="permission-label">{perm.label}</span>
                                        <span className="permission-desc">{perm.desc}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Permissions;
