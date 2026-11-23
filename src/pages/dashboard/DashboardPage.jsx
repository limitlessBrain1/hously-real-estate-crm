import React from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Users,
  PhoneCall,
  CalendarCheck,
  Plus,
  ArrowUpRight,
  Clock,
  CheckCircle2
} from 'lucide-react';
import Button from '../../components/common/Button';
import Card, { CardHeader, CardBody } from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { useAuth } from '../../context/AuthContext';
import storage from '../../utils/storage';

export const DashboardPage = () => {
  const { user } = useAuth();
  const properties = storage.get('properties', []);
  const leads = storage.get('leads', []);
  const followups = storage.get('followups', []);
  const visits = storage.get('site_visits', []);

  const stats = [
    {
      title: 'Total Properties',
      value: properties.length,
      change: '+12% this month',
      icon: Building2,
      color: 'var(--hously-blue)',
      link: '/properties'
    },
    {
      title: 'Active Leads',
      value: leads.filter((l) => l.stage !== 'Converted' && l.stage !== 'Lost').length,
      change: `${leads.length} total leads`,
      icon: Users,
      color: 'var(--hously-yellow)',
      link: '/leads'
    },
    {
      title: 'Follow-ups Due Today',
      value: followups.filter((f) => f.status === 'Pending').length,
      change: 'Requires attention',
      icon: PhoneCall,
      color: 'var(--status-danger)',
      link: '/follow-ups'
    },
    {
      title: 'Site Visits',
      value: visits.length,
      change: '2 scheduled this week',
      icon: CalendarCheck,
      color: 'var(--status-success)',
      link: '/site-visits'
    }
  ];

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Executive Dashboard</h1>
          <p className="page-subtitle">
            Welcome back, {user?.name || 'Executive'}! Here is your daily real estate portfolio summary.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Link to="/properties">
            <Button variant="secondary" icon={Building2}>View Properties</Button>
          </Link>
          <Link to="/leads">
            <Button variant="primary" icon={Plus}>Add New Lead</Button>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '20px',
        marginBottom: '28px'
      }}>
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Link key={i} to={stat.link} style={{ textDecoration: 'none' }}>
              <Card style={{ height: '100%' }}>
                <CardBody>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                    <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: '600', color: 'var(--text-secondary)' }}>
                      {stat.title}
                    </span>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--bg-app)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: stat.color
                    }}>
                      <Icon size={20} />
                    </div>
                  </div>
                  <div style={{ fontSize: 'var(--font-size-3xl)', fontWeight: '700', color: 'var(--hously-navy)', marginBottom: '4px' }}>
                    {stat.value}
                  </div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <ArrowUpRight size={14} color="var(--status-success)" />
                    <span>{stat.change}</span>
                  </div>
                </CardBody>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Overview Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '24px'
      }}>
        {/* Recent Active Leads */}
        <Card>
          <CardHeader
            title="Recent Inquiries & Leads"
            subtitle="Real-time pipeline synchronization"
            action={<Link to="/leads"><Button variant="outline" size="sm">All Leads</Button></Link>}
          />
          <CardBody style={{ padding: 0 }}>
            {leads.slice(0, 4).map((lead) => (
              <div
                key={lead.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 22px',
                  borderBottom: '1px solid var(--border-color-light)'
                }}
              >
                <div>
                  <div style={{ fontWeight: '600', fontSize: 'var(--font-size-sm)', color: 'var(--text-primary)' }}>
                    {lead.name}
                  </div>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>
                    Source: {lead.source} • Priority: {lead.priority}
                  </div>
                </div>
                <Badge variant={lead.stage === 'Converted' ? 'success' : 'accent'}>
                  {lead.stage}
                </Badge>
              </div>
            ))}
          </CardBody>
        </Card>

        {/* Priority Follow-ups */}
        <Card>
          <CardHeader
            title="Today's Priority Follow-ups"
            subtitle="Scheduled telephone and meeting reminders"
            action={<Link to="/follow-ups"><Button variant="outline" size="sm">Manage</Button></Link>}
          />
          <CardBody style={{ padding: 0 }}>
            {followups.slice(0, 4).map((foll) => (
              <div
                key={foll.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 22px',
                  borderBottom: '1px solid var(--border-color-light)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: 34,
                    height: 34,
                    borderRadius: '50%',
                    backgroundColor: foll.status === 'Completed' ? 'var(--status-success-light)' : 'var(--hously-yellow-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: foll.status === 'Completed' ? 'var(--status-success)' : 'var(--hously-yellow-text)'
                  }}>
                    {foll.status === 'Completed' ? <CheckCircle2 size={16} /> : <Clock size={16} />}
                  </div>
                  <div>
                    <div style={{ fontWeight: '600', fontSize: 'var(--font-size-sm)', color: 'var(--text-primary)' }}>
                      {foll.leadName}
                    </div>
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>
                      {foll.type} • {foll.notes.slice(0, 42)}...
                    </div>
                  </div>
                </div>
                <Badge variant={foll.status === 'Completed' ? 'success' : 'warning'}>
                  {foll.status}
                </Badge>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
