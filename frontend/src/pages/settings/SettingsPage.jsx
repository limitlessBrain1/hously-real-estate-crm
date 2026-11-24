import React, { useState } from 'react';
import { User, Lock, Shield, Save, CheckCircle2 } from 'lucide-react';
import Button from '../../components/common/Button';
import Card, { CardBody, CardHeader } from '../../components/common/Card';
import Input from '../../components/common/Input';
import { useAuth } from '../../context/AuthContext';
import profileService from '../../services/profileService';

export const SettingsPage = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({
    name: user?.name || 'Vikram Malhotra',
    email: user?.email || 'vikram.m@hously.in',
    phone: user?.phone || '+91 98765 43210',
    department: user?.department || 'Premium Real Estate Advisory',
    bio: user?.bio || ''
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [successMsg, setSuccessMsg] = useState('');

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    const updated = await profileService.updateProfile(profileData);
    updateUser(updated);
    setSuccessMsg('Profile details successfully updated.');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    await profileService.changePassword(passwordData);
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setSuccessMsg('Password updated securely.');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Executive Settings & Profile</h1>
          <p className="page-subtitle">
            Configure advisory identity, security preferences, and system notification controls.
          </p>
        </div>
      </div>

      {successMsg && (
        <div style={{
          padding: '12px 18px',
          backgroundColor: 'var(--status-success-light)',
          color: 'var(--status-success-text)',
          borderRadius: 'var(--radius-md)',
          fontSize: 'var(--font-size-sm)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '20px'
        }}>
          <CheckCircle2 size={16} />
          {successMsg}
        </div>
      )}

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <button
          onClick={() => setActiveTab('profile')}
          className={`btn ${activeTab === 'profile' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
        >
          <User size={14} /> Profile Information
        </button>
        <button
          onClick={() => setActiveTab('security')}
          className={`btn ${activeTab === 'security' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
        >
          <Lock size={14} /> Security & Password
        </button>
      </div>

      {activeTab === 'profile' ? (
        <Card style={{ maxWidth: '720px' }}>
          <CardHeader title="Executive Profile Information" subtitle="Public identity used in customer communication" />
          <CardBody>
            <form onSubmit={handleProfileSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <Input
                  label="Full Name"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  required
                />
                <Input
                  label="Corporate Email"
                  type="email"
                  value={profileData.email}
                  disabled
                />
                <Input
                  label="Contact Phone"
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  required
                />
                <Input
                  label="Department / Unit"
                  value={profileData.department}
                  onChange={(e) => setProfileData({ ...profileData, department: e.target.value })}
                />
              </div>

              <div className="form-group" style={{ marginTop: '8px' }}>
                <label className="form-label">Professional Bio / Overview</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={profileData.bio}
                  onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                />
              </div>

              <div style={{ marginTop: '20px' }}>
                <Button type="submit" variant="primary" icon={Save}>
                  Save Profile Changes
                </Button>
              </div>
            </form>
          </CardBody>
        </Card>
      ) : (
        <Card style={{ maxWidth: '540px' }}>
          <CardHeader title="Change Password" subtitle="Ensure your account is protected with a strong passphrase" />
          <CardBody>
            <form onSubmit={handlePasswordSubmit}>
              <Input
                label="Current Password"
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                required
              />
              <Input
                label="New Password"
                type="password"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                required
              />
              <Input
                label="Confirm New Password"
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                required
              />

              <div style={{ marginTop: '20px' }}>
                <Button type="submit" variant="primary" icon={Shield}>
                  Update Password
                </Button>
              </div>
            </form>
          </CardBody>
        </Card>
      )}
    </div>
  );
};

export default SettingsPage;
