import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import HouslyLogo from '../../components/common/HouslyLogo';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuth } from '../../context/AuthContext';
import '../../styles/auth.css';

export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fromPath = location.state?.from?.pathname || '/dashboard';

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleFillDemo = () => {
    setFormData({
      email: 'vikram.m@hously.in',
      password: 'Password@123'
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!formData.email || !formData.password) {
      setError('Please provide both email and password.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await login(formData);
      navigate(fromPath, { replace: true });
    } catch (err) {
      setError(err.message || 'Authentication failed. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <HouslyLogo height={42} />
          <h2>Welcome back</h2>
          <p>Enter your executive credentials to access Hously CRM</p>
        </div>

        {error && (
          <div style={{
            padding: '12px 14px',
            backgroundColor: 'var(--status-danger-light)',
            color: 'var(--status-danger-text)',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--font-size-sm)',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <Input
            label="Corporate Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            icon={Mail}
            required
            disabled={loading}
            placeholder="executive@hously.in"
          />

          <Input
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            icon={Lock}
            required
            disabled={loading}
            placeholder="••••••••"
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
            <Link to="/forgot-password" style={{ fontSize: 'var(--font-size-xs)', fontWeight: '500' }}>
              Forgot password?
            </Link>
          </div>

          <Button
            type="submit"
            variant="primary"
            loading={loading}
            disabled={loading}
            icon={ArrowRight}
            iconPosition="right"
            style={{ width: '100%' }}
          >
            {loading ? 'Authenticating...' : 'Sign In to CRM'}
          </Button>
        </form>

        <div style={{
          marginTop: '20px',
          padding: '12px',
          backgroundColor: 'var(--hously-blue-light)',
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldCheck size={18} color="var(--hously-blue)" />
            <span style={{ fontSize: '11px', color: 'var(--hously-blue)', fontWeight: '500' }}>
              First time testing?
            </span>
          </div>
          <button
            type="button"
            onClick={handleFillDemo}
            style={{
              fontSize: '11px',
              color: 'var(--hously-blue)',
              fontWeight: '700',
              textDecoration: 'underline',
              cursor: 'pointer',
              background: 'none',
              border: 'none'
            }}
          >
            Fill Demo
          </button>
        </div>

        <div className="auth-footer">
          Don't have an account?{' '}
          <Link to="/register" style={{ fontWeight: '600' }}>
            Register Executive
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
