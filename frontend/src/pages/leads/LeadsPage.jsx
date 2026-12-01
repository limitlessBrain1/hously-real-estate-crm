import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Phone, Mail, Eye, Edit, Trash2 } from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import leadService from '../../services/leadService';
import { formatCurrency, formatPhoneNumber } from '../../utils/formatters';
import Input from '../../components/common/Input';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import LeadForm from './LeadForm';

const STAGE_COLORS = {
  New: 'primary',
  Contacted: 'info',
  Interested: 'accent',
  'Site Visit Scheduled': 'warning',
  Negotiation: 'warning',
  Converted: 'success',
  Lost: 'danger',
};

export const LeadsPage = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const totalLeads = leads.length;
  const newLeads = leads.filter(l => l.stage === 'New').length;
  const interestedLeads = leads.filter(l => l.stage === 'Interested').length;
  const convertedLeads = leads.filter(l => l.stage === 'Converted').length;

  const dashboardCards = [
    { title: 'Total Leads', value: totalLeads, color: 'primary' },
    { title: 'New Leads', value: newLeads, color: 'info' },
    { title: 'Interested Leads', value: interestedLeads, color: 'accent' },
    { title: 'Converted Leads', value: convertedLeads, color: 'success' },
  ];


  const itemsPerPage = 10;

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const data = await leadService.getAll();
      setLeads(data);
    } catch (err) {
      console.error('Failed to fetch leads', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this lead?')) return;
    try {
      await leadService.delete(id);
      await fetchLeads();
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  const openAddModal = () => {
    setEditId(null);
    setIsModalOpen(true);
  };

  const openEditModal = (id) => {
    setEditId(id);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  // Filtering & searching
  const filtered = leads.filter((lead) => {
    const q = searchQuery.toLowerCase();
    return (
      lead.name.toLowerCase().includes(q) ||
      lead.email.toLowerCase().includes(q) ||
      lead.phone.includes(q)
    );
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const displayed = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Lead Management</h1>
          <p className="page-subtitle">Track inquiries, lead acquisition stages, and communication pipelines.</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button variant="primary" icon={Plus} onClick={openAddModal}>Add New Lead</Button>
        </div>
      </div>

      {/* Search */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
        <Input placeholder="Search by name, email, or phone" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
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
                  {displayed.map((lead) => (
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
                      <td style={{ padding: '16px 20px', fontWeight: '600', color: 'var(--text-primary)' }}>{formatCurrency(lead.budget, true)}</td>
                      <td style={{ padding: '16px 20px' }}>
                        <Badge variant={lead.priority === 'High' ? 'danger' : lead.priority === 'Medium' ? 'warning' : 'neutral'}>{lead.priority}</Badge>
                      </td>
                      <td style={{ padding: '16px 20px' }}>
                        <Badge variant={STAGE_COLORS[lead.stage] || 'neutral'}>{lead.stage}</Badge>
                      </td>
                      <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                        <Link to={`/leads/${lead.id}`}>
                          <Button variant="secondary" size="sm" icon={Eye}>View</Button>
                        </Link>
                        <Button variant="ghost" size="sm" icon={Edit} onClick={() => openEditModal(lead.id)} style={{ marginLeft: '4px' }} />
                        <Button variant="ghost" size="sm" icon={Trash2} onClick={() => handleDelete(lead.id)} style={{ marginLeft: '4px' }} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {totalPages > 1 && (
            <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '8px' }}>
              <Button variant="secondary" disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Prev</Button>
              <span style={{ alignSelf: 'center' }}>Page {currentPage} of {totalPages}</span>
              <Button variant="secondary" disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Next</Button>
            </div>
          )}
        </>
      )}

      <LeadForm isOpen={isModalOpen} onClose={closeModal} editId={editId} refreshList={fetchLeads} />
    </div>
  );
};

export default LeadsPage;
