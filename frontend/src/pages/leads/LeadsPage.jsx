import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Phone, Mail, Eye } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import leadService from '../../services/leadService';
import { formatCurrency, formatPhoneNumber } from '../../utils/formatters';

const STAGE_COLORS = {
  New: 'primary',
  Contacted: 'info',
  Interested: 'accent',
  'Site Visit Scheduled': 'warning',
  Negotiation: 'warning',
  Converted: 'success',
  Lost: 'danger'
};

export const LeadsPage = () => {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    leadService.getAll().then((data) => {
      setLeads(data);
    });
  }, []);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Lead Management</h1>
          <p className="page-subtitle">
            Track inquiries, lead acquisition stages, and communication pipelines.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button variant="primary" icon={Plus}>Add New Lead</Button>
        </div>
      </div>

      <Card>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 'var(--font-size-sm)' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-app)', color: 'var(--text-secondary)' }}>
                <th style={{ padding: '14px 20px', fontWeight: '600' }}>Lead Name</th>
                <th style={{ padding: '14px 20px', fontWeight: '600' }}>Contact</th>
                <th style={{ padding: '14px 20px', fontWeight: '600' }}>Source</th>
                <th style={{ padding: '14px 20px', fontWeight: '600' }}>Budget</th>
                <th style={{ padding: '14px 20px', fontWeight: '600' }}>Priority</th>
                <th style={{ padding: '14px 20px', fontWeight: '600' }}>Stage</th>
                <th style={{ padding: '14px 20px', fontWeight: '600', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} style={{ borderBottom: '1px solid var(--border-color-light)' }}>
                  <td style={{ padding: '16px 20px' }}>
                    <div style={{ fontWeight: '600', color: 'var(--hously-navy)' }}>{lead.name}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Exec: {lead.assignedExecutive}</div>
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Phone size={13} color="var(--hously-blue)" />
                      <span>{formatPhoneNumber(lead.phone)}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-muted)' }}>
                      <Mail size={13} />
                      <span>{lead.email}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <Badge variant="neutral">{lead.source}</Badge>
                  </td>
                  <td style={{ padding: '16px 20px', fontWeight: '600', color: 'var(--text-primary)' }}>
                    {formatCurrency(lead.budget, true)}
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <Badge variant={lead.priority === 'High' ? 'danger' : lead.priority === 'Medium' ? 'warning' : 'neutral'}>
                      {lead.priority}
                    </Badge>
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <Badge variant={STAGE_COLORS[lead.stage] || 'neutral'}>
                      {lead.stage}
                    </Badge>
                  </td>
                  <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                    <Link to={`/leads/${lead.id}`}>
                      <Button variant="secondary" size="sm" icon={Eye}>
                        View
                      </Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default LeadsPage;
