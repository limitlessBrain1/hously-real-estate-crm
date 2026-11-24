import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Share2, Phone, Calendar } from 'lucide-react';
import Button from '../../components/common/Button';
import Card, { CardBody, CardHeader } from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import propertyService from '../../services/propertyService';
import { formatCurrency } from '../../utils/formatters';

export const PropertyDetailsPage = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    propertyService.getAll().then((list) => {
      const match = list.find((p) => p.id === id) || list[0];
      setProperty(match);
      setLoading(false);
    });
  }, [id]);

  if (loading || !property) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Loading property details...</div>;
  }

  return (
    <div>
      <div style={{ marginBottom: '18px' }}>
        <Link to="/properties" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: 'var(--font-size-sm)', fontWeight: '500' }}>
          <ArrowLeft size={16} /> Back to Listings
        </Link>
      </div>

      <div className="page-header">
        <div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
            <Badge variant="accent">{property.type}</Badge>
            <Badge variant={property.purpose === 'Buy' ? 'primary' : 'info'}>{property.purpose}</Badge>
            <Badge variant={property.status === 'Available' ? 'success' : 'warning'}>{property.status}</Badge>
          </div>
          <h1 className="page-title">{property.title}</h1>
          <p className="page-subtitle" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <MapPin size={15} /> {property.location}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <Button variant="secondary" icon={Share2}>Share Listing</Button>
          <Button variant="primary" icon={Calendar}>Schedule Site Visit</Button>
        </div>
      </div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div>
          {/* Main Gallery Preview */}
          <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', height: '380px', marginBottom: '24px' }}>
            <img
              src={property.images[0]}
              alt={property.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <Card style={{ marginBottom: '24px' }}>
            <CardHeader title="Property Overview & Specs" />
            <CardBody>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '20px' }}>
                <div style={{ padding: '12px', background: 'var(--bg-app)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Asking Price</div>
                  <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: '700', color: 'var(--hously-blue)' }}>
                    {formatCurrency(property.price)}
                  </div>
                </div>
                <div style={{ padding: '12px', background: 'var(--bg-app)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Super Built-up Area</div>
                  <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: '700', color: 'var(--text-primary)' }}>
                    {property.area} sq.ft
                  </div>
                </div>
                <div style={{ padding: '12px', background: 'var(--bg-app)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)' }}>Configuration</div>
                  <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: '700', color: 'var(--text-primary)' }}>
                    {property.bhk > 0 ? `${property.bhk} BHK` : 'Grade-A Commercial'}
                  </div>
                </div>
              </div>

              <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: '600', marginBottom: '8px' }}>Description</h4>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {property.description}
              </p>
            </CardBody>
          </Card>
        </div>

        {/* Sidebar Info */}
        <div>
          <Card>
            <CardHeader title="Advisory & Action Center" />
            <CardBody>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <Button variant="primary" icon={Phone} style={{ width: '100%' }}>
                  Call Assigned Client
                </Button>
                <Button variant="secondary" icon={Calendar} style={{ width: '100%' }}>
                  Book Site Visit
                </Button>
                <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '16px', marginTop: '8px' }}>
                  <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '700' }}>
                    Listing Reference
                  </span>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--hously-navy)', marginTop: '4px' }}>
                    ID: {property.id}
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetailsPage;
