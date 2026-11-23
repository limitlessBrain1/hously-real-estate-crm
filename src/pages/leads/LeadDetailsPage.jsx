import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Phone, Mail, MessageSquare, Calendar } from 'lucide-react';
import Button from '../../components/common/Button';
import Card, { CardBody, CardHeader } from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import leadService from '../../services/leadService';
import { formatCurrency, formatPhoneNumber } from '../../utils/formatters';

export const LeadDetailsPage = () => {
  const { id } = useParams();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    leadService.getAll().then((list) => {
      const match = list.find((l) => l.id === id) || list[0];
      setLead(match);
      setLoading(false);
    });
  }, [id]);

  if (loading || !lead) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Loading customer lead details...</div>;
  }

  return (
    <div>
      <div style={{ marginBottom: '18px' }}>
        <Link to="/leads" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: 'var(--font-size-sm)', fontWeight: '500' }}>
          <ArrowLeft size={16} /> Back to Leads
        </Link>
      </div>

      <div className="page-header">
        <div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
            <Badge variant="primary">{lead.source}</Badge>
            <Badge variant="accent">{lead.stage}</Badge>
            <Badge variant={lead.priority === 'High' ? 'danger' : 'neutral'}>Priority: {lead.priority}</Badge>
          </div>
          <h1 className="page-title">{lead.name}</h1>
          <p className="page-subtitle">Assigned Executive: {lead.assignedExecutive}</p>
        </div>

        {/* Communication Quick Actions */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <a href={`tel:${lead.phone}`}>
            <Button variant="primary" icon={Phone}>Call Client</Button>
          </a>
          <a href={`https://wa.me/91${lead.phone}`} target="_blank" rel="noopener noreferrer">
            <Button variant="accent" icon={MessageSquare}>WhatsApp</Button>
          </a>
          <a href={`mailto:${lead.email}`}>
            <Button variant="secondary" icon={Mail}>Email</Button>
          </a>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div>
          <Card style={{ marginBottom: '24px' }}>
            <CardHeader title="Lead Profile & Requirements" />
            <CardBody>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '20px' }}>
                <div style={{ padding: '12px', background: 'var(--bg-app)', borderRadius: 'var(--radius-md)' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Phone Number</span>
                  <div style={{ fontWeight: '600', fontSize: '14px', marginTop: '2px' }}>
                    {formatPhoneNumber(lead.phone)}
                  </div>
                </div>
                <div style={{ padding: '12px', background: 'var(--bg-app)', borderRadius: 'var(--radius-md)' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Email Address</span>
                  <div style={{ fontWeight: '600', fontSize: '14px', marginTop: '2px' }}>
                    {lead.email}
                  </div>
                </div>
                <div style={{ padding: '12px', background: 'var(--bg-app)', borderRadius: 'var(--radius-md)' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Investment Budget</span>
                  <div style={{ fontWeight: '600', fontSize: '14px', color: 'var(--hously-blue)', marginTop: '2px' }}>
                    {formatCurrency(lead.budget)}
                  </div>
                </div>
                <div style={{ padding: '12px', background: 'var(--bg-app)', borderRadius: 'var(--radius-md)' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Lead Acquisition Source</span>
                  <div style={{ fontWeight: '600', fontSize: '14px', marginTop: '2px' }}>
                    {lead.source}
                  </div>
                </div>
              </div>

              <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: '600', marginBottom: '8px' }}>Executive Remarks</h4>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)', background: 'var(--bg-app)', padding: '14px', borderRadius: 'var(--radius-md)' }}>
                {lead.remarks}
              </p>
            </CardBody>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader title="Next Scheduled Actions" />
            <CardBody>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <Button variant="secondary" icon={Calendar} style={{ width: '100%' }}>
                  Schedule Site Visit
                </Button>
                <Button variant="outline" icon={Phone} style={{ width: '100%' }}>
                  Log Call / Follow-up
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LeadDetailsPage;
