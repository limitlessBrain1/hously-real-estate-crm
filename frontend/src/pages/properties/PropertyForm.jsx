import React, { useState, useEffect, useRef } from 'react';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import propertyService from '../../services/propertyService';
import { toast } from 'react-hot-toast';
import { Upload, X, Image as ImageIcon, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

export const PropertyForm = ({ isOpen, onClose, editId, refreshList }) => {
  const isEdit = Boolean(editId);
  const fileInputRef = useRef(null);

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Selected files pending upload or uploaded
  // each item: { id, file?: File, previewUrl: string, uploadedUrl?: string, isUploaded: boolean, size: number, name: string }
  const [selectedImages, setSelectedImages] = useState([]);

  const [form, setForm] = useState({
    title: '',
    type: '',
    purpose: 'Buy', // Buy / Rent
    location: '',
    price: '',
    bhk: '',
    area: '',
    description: '',
    status: 'Available',
    images: '' // comma‑separated URLs
  });

  // Load existing data when editing
  useEffect(() => {
    if (isEdit && isOpen) {
      setLoading(true);
      setErrorMsg('');
      setSuccessMsg('');
      propertyService.getById(editId)
        .then(data => {
          setForm({
            title: data.title || '',
            type: data.type || '',
            purpose: data.purpose || 'Buy',
            location: data.location || '',
            price: data.price || '',
            bhk: data.bhk !== undefined ? data.bhk : '',
            area: data.area || '',
            description: data.description || '',
            status: data.status || 'Available',
            images: (Array.isArray(data.images) ? data.images.join(', ') : data.images) || ''
          });

          // Pre-populate existing images into preview list
          if (Array.isArray(data.images) && data.images.length > 0) {
            setSelectedImages(
              data.images.map((url, idx) => ({
                id: `existing-${idx}-${Date.now()}`,
                previewUrl: url,
                uploadedUrl: url,
                isUploaded: true,
                name: `Existing Image ${idx + 1}`,
                size: 0
              }))
            );
          } else {
            setSelectedImages([]);
          }
        })
        .catch(() => toast.error('Failed to load property details'))
        .finally(() => setLoading(false));
    } else if (!isEdit && isOpen) {
      // Reset form on open for creation
      setForm({
        title: '',
        type: '',
        purpose: 'Buy',
        location: '',
        price: '',
        bhk: '',
        area: '',
        description: '',
        status: 'Available',
        images: ''
      });
      setSelectedImages([]);
      setErrorMsg('');
      setSuccessMsg('');
      setUploadProgress(0);
    }
  }, [editId, isEdit, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // Image File Selection & Validation
  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    setErrorMsg('');
    setSuccessMsg('');

    const maxFileSize = 5 * 1024 * 1024; // 5 MB
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];

    const validNewImages = [];
    const errors = [];

    files.forEach(file => {
      // Validation 1: MIME Type
      if (!allowedTypes.includes(file.type)) {
        errors.push(`"${file.name}" is not a supported format (Use JPG, PNG, WEBP, GIF, SVG).`);
        return;
      }
      // Validation 2: File Size
      if (file.size > maxFileSize) {
        errors.push(`"${file.name}" exceeds the 5 MB limit (${(file.size / (1024 * 1024)).toFixed(2)} MB).`);
        return;
      }

      // Create preview object
      validNewImages.push({
        id: `local-${Date.now()}-${Math.random()}`,
        file,
        previewUrl: URL.createObjectURL(file),
        uploadedUrl: null,
        isUploaded: false,
        size: file.size,
        name: file.name
      });
    });

    if (errors.length > 0) {
      setErrorMsg(errors.join(' '));
    }

    if (validNewImages.length > 0) {
      setSelectedImages(prev => [...prev, ...validNewImages]);
      setSuccessMsg(`Added ${validNewImages.length} image(s). Ready to upload.`);
    }

    // Reset input value so same files can be chosen again if needed
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Remove individual image from selection or existing list
  const handleRemoveImage = (imgId) => {
    setSelectedImages(prev => {
      const target = prev.find(img => img.id === imgId);
      if (target && target.previewUrl && target.previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter(img => img.id !== imgId);
    });
  };

  // Upload pending local images to server
  const handleUploadImagesToServer = async () => {
    const pendingImages = selectedImages.filter(img => !img.isUploaded && img.file);
    if (!pendingImages.length) {
      toast('No new images to upload', { icon: 'ℹ️' });
      return;
    }

    setUploading(true);
    setUploadProgress(0);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const filesToUpload = pendingImages.map(img => img.file);
      const res = await propertyService.uploadImages(filesToUpload, (percent) => {
        setUploadProgress(percent);
      });

      if (res.success && res.urls) {
        // Mark pending images as uploaded with their permanent server URLs
        setSelectedImages(prev => {
          let urlIdx = 0;
          return prev.map(img => {
            if (!img.isUploaded && img.file) {
              const permanentUrl = res.urls[urlIdx++];
              return {
                ...img,
                isUploaded: true,
                uploadedUrl: permanentUrl,
                previewUrl: permanentUrl
              };
            }
            return img;
          });
        });

        setSuccessMsg(res.message || 'Images uploaded successfully to backend!');
        toast.success(`${res.urls.length} image(s) uploaded successfully!`);
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Image upload failed. Please try again.';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    // If there are pending un-uploaded local files, upload them first
    const pendingImages = selectedImages.filter(img => !img.isUploaded && img.file);
    let allUploadedUrls = selectedImages
      .filter(img => img.isUploaded && img.uploadedUrl)
      .map(img => img.uploadedUrl);

    setLoading(true);

    try {
      if (pendingImages.length > 0) {
        setUploading(true);
        const filesToUpload = pendingImages.map(img => img.file);
        const uploadRes = await propertyService.uploadImages(filesToUpload, (p) => setUploadProgress(p));
        if (uploadRes.success && uploadRes.urls) {
          allUploadedUrls = [...allUploadedUrls, ...uploadRes.urls];
        }
        setUploading(false);
      }

      // Merge with any manual comma-separated URLs in form.images
      const manualUrls = form.images
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);

      // Combine unique URLs
      const combinedImages = Array.from(new Set([...allUploadedUrls, ...manualUrls]));

      // Fallback: If no images provided at all, use default luxury architectural placeholder
      const finalImages = combinedImages.length > 0 
        ? combinedImages 
        : ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'];

      const payload = {
        title: form.title.trim(),
        type: form.type.trim(),
        purpose: form.purpose,
        location: form.location.trim(),
        price: Number(form.price),
        bhk: Number(form.bhk) || 0,
        area: Number(form.area),
        description: form.description.trim(),
        status: form.status,
        images: finalImages
      };

      if (isEdit) {
        await propertyService.update(editId, payload);
        toast.success('Property updated successfully');
      } else {
        await propertyService.create(payload);
        toast.success('Property created successfully');
      }

      onClose();
      refreshList();
    } catch (err) {
      const msg = err?.response?.data?.message || err.message || 'Operation failed';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
      setUploading(false);
    }
  };

  const pendingCount = selectedImages.filter(img => !img.isUploaded).length;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? 'Edit Property Listing' : 'Add New Property Listing'}
      maxWidth={680}
      footer={
        <div style={{ display: 'flex', gap: '10px', width: '100%', justifyContent: 'flex-end', alignItems: 'center' }}>
          <Button type="button" variant="secondary" onClick={onClose} disabled={loading || uploading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" onClick={handleSubmit} disabled={loading || uploading}>
            {loading || uploading ? (
              <>
                <Loader2 size={16} className="animate-spin" style={{ marginRight: '6px' }} />
                {uploading ? `Uploading (${uploadProgress}%)…` : 'Saving…'}
              </>
            ) : isEdit ? (
              'Update Property'
            ) : (
              'Create Property'
            )}
          </Button>
        </div>
      }
    >
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {errorMsg && (
          <div style={{
            padding: '10px 14px',
            backgroundColor: 'var(--status-danger-light)',
            color: 'var(--status-danger-text)',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--font-size-sm)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <AlertCircle size={16} style={{ flexShrink: 0 }} />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div style={{
            padding: '10px 14px',
            backgroundColor: 'var(--status-success-light)',
            color: 'var(--status-success-text)',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--font-size-sm)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <CheckCircle2 size={16} style={{ flexShrink: 0 }} />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Title & Type */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px' }}>
          <Input
            label="Property Title"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            placeholder="e.g. Skyline Luxury Residences 3BHK"
          />
          <Input
            label="Property Type"
            name="type"
            value={form.type}
            onChange={handleChange}
            required
            placeholder="Apartment, Villa, Commercial, Penthouse..."
          />
        </div>

        {/* Purpose, Price & Status */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
          <div className="form-group">
            <label className="form-label">
              Listing Purpose <span style={{ color: 'var(--status-danger)' }}>*</span>
            </label>
            <select name="purpose" value={form.purpose} onChange={handleChange} className="input" style={{ width: '100%', padding: '9px 12px' }}>
              <option value="Buy">For Sale (Buy)</option>
              <option value="Rent">For Lease (Rent)</option>
            </select>
          </div>

          <Input
            label="Price (₹)"
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            required
            placeholder="e.g. 18500000"
          />

          <div className="form-group">
            <label className="form-label">Listing Status</label>
            <select name="status" value={form.status} onChange={handleChange} className="input" style={{ width: '100%', padding: '9px 12px' }}>
              <option value="Available">Available</option>
              <option value="Under Offer">Under Offer</option>
              <option value="Pending">Pending</option>
              <option value="Sold">Sold</option>
            </select>
          </div>
        </div>

        {/* Location, BHK, Area */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '12px' }}>
          <Input
            label="Location / Area"
            name="location"
            value={form.location}
            onChange={handleChange}
            required
            placeholder="e.g. Worli, Mumbai"
          />
          <Input
            label="Bedrooms (BHK)"
            name="bhk"
            type="number"
            value={form.bhk}
            onChange={handleChange}
            placeholder="0 for Commercial"
          />
          <Input
            label="Area (sq.ft)"
            name="area"
            type="number"
            value={form.area}
            onChange={handleChange}
            required
            placeholder="e.g. 1850"
          />
        </div>

        {/* Description */}
        <div className="form-group">
          <label className="form-label">Property Description</label>
          <textarea
            name="description"
            rows={3}
            placeholder="Highlight architecture, amenities, views, furnishings, and lease terms..."
            value={form.description}
            onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))}
            className="textarea"
            style={{ width: '100%', padding: '10px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', resize: 'vertical' }}
          />
        </div>

        {/* --- DEDICATED DIRECT IMAGE UPLOAD SECTION --- */}
        <div style={{
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          padding: '16px',
          backgroundColor: 'var(--bg-app)',
          marginTop: '4px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
            <div>
              <label style={{ fontWeight: '600', fontSize: 'var(--font-size-sm)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ImageIcon size={16} className="text-blue-600" />
                Upload Property Images
              </label>
              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>
                PNG, JPG, WEBP, GIF, SVG up to 5 MB per image. Select multiple images from your local device.
              </p>
            </div>

            {/* Hidden File Input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileSelect}
              accept="image/*"
              multiple
              style={{ display: 'none' }}
              disabled={loading || uploading}
            />

            <div style={{ display: 'flex', gap: '8px' }}>
              <Button
                type="button"
                variant="outline"
                size="sm"
                icon={Upload}
                onClick={() => fileInputRef.current?.click()}
                disabled={loading || uploading}
              >
                Upload Images
              </Button>

              {pendingCount > 0 && (
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={handleUploadImagesToServer}
                  disabled={uploading}
                >
                  {uploading ? `Uploading ${uploadProgress}%...` : `Sync ${pendingCount} Now`}
                </Button>
              )}
            </div>
          </div>

          {/* Upload Progress Bar */}
          {uploading && (
            <div style={{ marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-size-xs)', color: 'var(--hously-blue)', fontWeight: '600', marginBottom: '4px' }}>
                <span>Uploading images to server...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--border-color)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{
                  width: `${uploadProgress}%`,
                  height: '100%',
                  backgroundColor: 'var(--hously-blue)',
                  transition: 'width 0.2s ease'
                }} />
              </div>
            </div>
          )}

          {/* Image Previews Grid */}
          {selectedImages.length > 0 ? (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))',
              gap: '12px',
              marginTop: '10px'
            }}>
              {selectedImages.map((img) => (
                <div
                  key={img.id}
                  style={{
                    position: 'relative',
                    height: '85px',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    border: '1px solid var(--border-color)',
                    backgroundColor: '#000000'
                  }}
                >
                  <img
                    src={img.previewUrl}
                    alt={img.name || 'Property thumbnail'}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />

                  {/* Upload Status Badge */}
                  <div style={{
                    position: 'absolute',
                    bottom: '4px',
                    left: '4px',
                    padding: '2px 5px',
                    borderRadius: '4px',
                    fontSize: '10px',
                    fontWeight: '600',
                    backgroundColor: img.isUploaded ? 'rgba(16, 185, 129, 0.85)' : 'rgba(245, 158, 11, 0.85)',
                    color: '#FFFFFF'
                  }}>
                    {img.isUploaded ? 'Uploaded' : 'Pending'}
                  </div>

                  {/* Remove Button */}
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(img.id)}
                    style={{
                      position: 'absolute',
                      top: '4px',
                      right: '4px',
                      background: 'rgba(0, 0, 0, 0.65)',
                      color: '#FFFFFF',
                      border: 'none',
                      borderRadius: '50%',
                      width: '22px',
                      height: '22px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer'
                    }}
                    title="Remove image"
                  >
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div
              onClick={() => fileInputRef.current?.click()}
              style={{
                border: '2px dashed var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '20px',
                textAlign: 'center',
                cursor: 'pointer',
                backgroundColor: 'var(--bg-surface)',
                marginTop: '6px'
              }}
            >
              <Upload size={24} style={{ color: 'var(--text-muted)', margin: '0 auto 6px' }} />
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: '600', color: 'var(--text-primary)' }}>
                Click to browse and upload images
              </div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)', marginTop: '2px' }}>
                Files will be securely stored on the server and linked to this property.
              </div>
            </div>
          )}

          {/* Optional Alternative: Image URLs Field */}
          <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid var(--border-color)' }}>
            <Input
              label="Or Provide Image URLs (Optional comma-separated)"
              name="images"
              value={form.images}
              onChange={handleChange}
              placeholder="https://example.com/property1.jpg, https://example.com/property2.jpg"
            />
            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)', marginTop: '-8px' }}>
              You can combine both uploaded local images and external image URLs seamlessly.
            </p>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default PropertyForm;
