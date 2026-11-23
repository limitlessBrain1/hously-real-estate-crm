import React, { useState, useEffect } from 'react';
import { Plus, Clock, User, Building2 } from 'lucide-react';
import Button from '../../components/common/Button';
import Card, { CardBody } from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import siteVisitService from '../../services/siteVisitService';
import { formatDateTime } from '../../utils/formatters';

export const SiteVisitsPage = () => {
  const [visits, setVisits] = useState([]);

  useEffect(() => {
    siteVisitService.getAll().then((data) => {
      setVisits(data);
    });
  }, []);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Site Visits Schedule</h1>
          <p className="page-subtitle">
            Coordinate physical client property tours, inspections, and feedback logs.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button variant="primary" icon={Plus}>Book Site Visit</Button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '20px' }}>
        {visits.map((visit) => (
          <Card key={visit.id}>
            <CardBody>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Building2 size={18} color="var(--hously-blue)" />
                  <span style={{ fontWeight: '600', fontSize: 'var(--font-size-md)', color: 'var(--hously-navy)' }}>
                    {visit.propertyTitle}
                  </span>
                </div>
                <Badge variant={visit.status === 'Completed' ? 'success' : 'accent'}>
                  {visit.status}
                </Badge>
              </div>

              <div style={{ padding: '12px', background: 'var(--bg-app)', borderRadius: 'var(--radius-md)', marginBottom: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '500', color: 'var(--text-primary)', marginBottom: '4px' }}>
                  <User size={14} color="var(--text-muted)" /> Client: {visit.leadName}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-muted)' }}>
                  <Clock size={14} /> {formatDateTime(visit.scheduledAt)}
                </div>
              </div>

              {visit.remarks && (
                <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                  <strong>Remarks:</strong> {visit.remarks}
                </p>
              )}

              {visit.feedback && (
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--status-success-text)', background: 'var(--status-success-light)', padding: '8px 12px', borderRadius: 'var(--radius-sm)', marginBottom: '12px' }}>
                  <strong>Feedback:</strong> {visit.feedback}
                </div>
              )}

              <div style={{ display: 'flex', gap: '8px', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                <Button variant="secondary" size="sm" style={{ flex: 1 }}>Update Status</Button>
                <Button variant="outline" size="sm" style={{ flex: 1 }}>Add Feedback</Button>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SiteVisitsPage;
