import React from 'react';
import { Link } from 'react-router-dom';
import { FileQuestion, ArrowLeft } from 'lucide-react';
import Button from '../components/common/Button';

export const NotFoundPage = () => {
  return (
    <div style={{
      minHeight: '70vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '40px 20px'
    }}>
      <div style={{
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        backgroundColor: 'var(--hously-yellow-light)',
        color: 'var(--hously-yellow-text)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '20px'
      }}>
        <FileQuestion size={36} />
      </div>
      <h1 style={{ fontSize: '28px', fontWeight: '700', color: 'var(--hously-navy)', marginBottom: '8px' }}>
        404 - Page Not Found
      </h1>
      <p style={{ fontSize: '15px', color: 'var(--text-muted)', maxWidth: '440px', marginBottom: '24px' }}>
        The CRM resource or page you requested does not exist or has been moved to another section.
      </p>
      <Link to="/dashboard">
        <Button variant="primary" icon={ArrowLeft}>
          Return to Dashboard
        </Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
