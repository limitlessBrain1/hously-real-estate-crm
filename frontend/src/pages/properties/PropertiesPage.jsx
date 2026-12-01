import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, MapPin, Eye, Share2, Edit, Trash2 } from 'lucide-react';
import Button from '../../components/common/Button';
import Card, { CardBody } from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import propertyService from '../../services/propertyService';
import { formatCurrency } from '../../utils/formatters';
import Input from '../../components/common/Input';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import PropertyForm from './PropertyForm';

export const PropertiesPage = () => {
  const [properties, setProperties] = useState([]);
  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  const itemsPerPage = 10;

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const data = await propertyService.getAll();
      setProperties(data);
    } catch (err) {
      console.error('Failed to fetch properties', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this property?')) return;
    try {
      await propertyService.delete(id);
      await fetchProperties();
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
  const filtered = properties.filter((p) => {
    const matchesType = filterType === 'All' || p.purpose === filterType;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const displayed = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Property Listings</h1>
          <p className="page-subtitle">
            Manage portfolio inventory, luxury residential apartments, and commercial leases.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Button variant="primary" icon={Plus} onClick={openAddModal}>Add Property</Button>
        </div>
      </div>

      {/* Search & Filter */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
        <Input placeholder="Search by title or location" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
        {['All', 'Buy', 'Rent'].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilterType(tab)}
            className={`btn ${filterType === tab ? 'btn-primary' : 'btn-secondary'} btn-sm`}
          >
            {tab === 'All' ? 'All Properties' : tab === 'Buy' ? 'For Sale' : 'For Lease / Rent'}
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
            {displayed.map((item) => (
              <Card key={item.id}>
                <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
                  <img src={item.images[0]} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: '6px' }}>
                    <Badge variant="accent">{item.type}</Badge>
                    <Badge variant={item.purpose === 'Buy' ? 'primary' : 'info'}>
                      {item.purpose === 'Buy' ? 'Sale' : 'Rent'}
                    </Badge>
                  </div>
                  <div style={{ position: 'absolute', bottom: 12, right: 12 }}>
                    <Badge variant={item.status === 'Available' ? 'success' : 'warning'}>{item.status}</Badge>
                  </div>
                  <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: '6px' }}>
                    <Button variant="ghost" size="sm" icon={Edit} onClick={() => openEditModal(item.id)} />
                    <Button variant="ghost" size="sm" icon={Trash2} onClick={() => handleDelete(item.id)} />
                  </div>
                </div>
                <CardBody>
                  <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: '700', color: 'var(--hously-blue)', marginBottom: '4px' }}>
                    {formatCurrency(item.price)}
                    {item.purpose === 'Rent' && <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>/mo</span>}
                  </div>
                  <h3 style={{ fontSize: 'var(--font-size-md)', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '8px', lineHeight: 1.3 }}>
                    {item.title}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)', marginBottom: '14px' }}>
                    <MapPin size={14} />
                    <span>{item.location}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderTop: '1px solid var(--border-color)', fontSize: 'var(--font-size-xs)', color: 'var(--text-secondary)' }}>
                    <span>{item.bhk > 0 ? `${item.bhk} BHK` : 'Office Space'}</span>
                    <span>•</span>
                    <span>{item.area} sq.ft</span>
                    <span>•</span>
                    <span>{item.type}</span>
                  </div>
                  <div style={{ marginTop: '14px', display: 'flex', gap: '8px' }}>
                    <Link to={`/properties/${item.id}`} style={{ flex: 1 }}>
                      <Button variant="secondary" size="sm" icon={Eye} style={{ width: '100%' }}>Details</Button>
                    </Link>
                    <Button variant="outline" size="sm" icon={Share2} title="Share listing" />
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>

          {totalPages > 1 && (
            <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '8px' }}>
              <Button variant="secondary" disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Prev</Button>
              <span style={{ alignSelf: 'center' }}>Page {currentPage} of {totalPages}</span>
              <Button variant="secondary" disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Next</Button>
            </div>
          )}
        </>
      )}

      <PropertyForm isOpen={isModalOpen} onClose={closeModal} editId={editId} refreshList={fetchProperties} />
    </div>
  );
};

export default PropertiesPage;
