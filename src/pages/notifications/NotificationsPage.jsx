import React, { useState, useEffect } from 'react';
import { CheckCheck, Clock, Calendar, Users, Info } from 'lucide-react';
import Button from '../../components/common/Button';
import Card, { CardBody } from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import notificationService from '../../services/notificationService';
import { formatRelativeTime } from '../../utils/formatters';
import { useCrm } from '../../context/CrmContext';

const TYPE_ICONS = {
  reminder: Clock,
  visit: Calendar,
  lead: Users,
};

export const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([]);
  const { refreshNotificationCount } = useCrm();

  const loadNotifications = async () => {
    const list = await notificationService.getAll();
    setNotifications(list);
  };

  useEffect(() => {
    loadNotifications();
  }, []);

  const handleMarkAllRead = async () => {
    await notificationService.markAllAsRead();
    await loadNotifications();
    await refreshNotificationCount();
  };

  const handleMarkRead = async (id) => {
    await notificationService.markAsRead(id);
    await loadNotifications();
    await refreshNotificationCount();
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Alerts & Notifications</h1>
          <p className="page-subtitle">
            Stay informed on upcoming client appointments, follow-ups, and inbound inquiries.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button variant="secondary" icon={CheckCheck} onClick={handleMarkAllRead}>
            Mark All Read
          </Button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {notifications.map((item) => {
          const Icon = TYPE_ICONS[item.type] || Info;
          return (
            <Card
              key={item.id}
              style={{
                borderLeft: item.read ? '1px solid var(--border-color)' : '4px solid var(--hously-yellow)',
                backgroundColor: item.read ? 'var(--bg-surface)' : 'var(--hously-blue-light)'
              }}
            >
              <CardBody style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    backgroundColor: item.read ? 'var(--bg-app)' : '#FFFFFF',
                    color: item.read ? 'var(--text-muted)' : 'var(--hously-blue)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                      <span style={{ fontWeight: '600', fontSize: 'var(--font-size-sm)', color: 'var(--hously-navy)' }}>
                        {item.title}
                      </span>
                      {!item.read && <Badge variant="accent">New</Badge>}
                    </div>
                    <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-secondary)' }}>
                      {item.message}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>
                    {formatRelativeTime(item.timestamp)}
                  </span>
                  {!item.read && (
                    <Button variant="outline" size="sm" onClick={() => handleMarkRead(item.id)}>
                      Mark Read
                    </Button>
                  )}
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default NotificationsPage;
