import React, { useState, useEffect } from 'react';
import { Plus, Clock, CheckCircle2, Phone, MessageSquare, Mail, Users } from 'lucide-react';
import Button from '../../components/common/Button';
import Card, { CardBody } from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import followupService from '../../services/followupService';
import { formatDateTime, formatPhoneNumber } from '../../utils/formatters';

const TYPE_ICONS = {
  Call: Phone,
  WhatsApp: MessageSquare,
  Meeting: Users,
  Email: Mail
};

export const FollowupsPage = () => {
  const [followups, setFollowups] = useState([]);
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    followupService.getAll().then((data) => {
      setFollowups(data);
    });
  }, []);

  const handleComplete = async (id) => {
    const updated = await followupService.updateStatus(id, 'Completed');
    setFollowups((prev) => prev.map((f) => (f.id === id ? updated : f)));
  };

  const filtered = followups.filter((f) => {
    if (activeTab === 'Pending') return f.status === 'Pending';
    if (activeTab === 'Completed') return f.status === 'Completed';
    return true;
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Customer Follow-ups</h1>
          <p className="page-subtitle">
            Manage telephone calls, meetings, WhatsApp reminders, and follow-up history.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button variant="primary" icon={Plus}>Schedule Follow-up</Button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        {['All', 'Pending', 'Completed'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`btn ${activeTab === tab ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          >
            {tab} Follow-ups
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {filtered.map((item) => {
          const Icon = TYPE_ICONS[item.type] || Phone;
          return (
            <Card key={item.id}>
              <CardBody style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: item.status === 'Completed' ? 'var(--status-success-light)' : 'var(--hously-blue-light)',
                    color: item.status === 'Completed' ? 'var(--status-success)' : 'var(--hously-blue)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Icon size={20} />
                  </div>

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <span style={{ fontSize: 'var(--font-size-md)', fontWeight: '600', color: 'var(--hously-navy)' }}>
                        {item.leadName}
                      </span>
                      <Badge variant={item.status === 'Completed' ? 'success' : 'warning'}>
                        {item.status}
                      </Badge>
                      <Badge variant="neutral">{item.type}</Badge>
                    </div>

                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                      {item.notes}
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={13} /> {formatDateTime(item.scheduledAt)}
                      </span>
                      <span>•</span>
                      <span>{formatPhoneNumber(item.phone)}</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {item.status === 'Pending' && (
                    <Button
                      variant="primary"
                      size="sm"
                      icon={CheckCircle2}
                      onClick={() => handleComplete(item.id)}
                    >
                      Mark Complete
                    </Button>
                  )}
                  <a href={`tel:${item.phone}`}>
                    <Button variant="secondary" size="sm" icon={Phone}>Call</Button>
                  </a>
                  <a href={`https://wa.me/91${item.phone}`} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm" icon={MessageSquare}>WhatsApp</Button>
                  </a>
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default FollowupsPage;
