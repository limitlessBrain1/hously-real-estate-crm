import React, { useState, useEffect } from 'react';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import leadService from '../../services/leadService';
import { toast } from 'react-hot-toast';

export const LeadForm = ({ isOpen, onClose, editId, refreshList }) => {
  const isEdit = Boolean(editId);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    source: 'Website',
    assignedExecutive: '',
    priority: 'Medium',
    stage: 'New',
    remarks: ''
  });

  useEffect(() => {
    if (isEdit) {
      setLoading(true);
      leadService.getById(editId)
        .then(data => {
          setForm({
            name: data.name || '',
            phone: data.phone || '',
            email: data.email || '',
            source: data.source || 'Website',
            assignedExecutive: data.assignedExecutive || '',
            priority: data.priority || 'Medium',
            stage: data.stage || 'New',
            remarks: data.remarks || ''
          });
        })
        .catch(() => toast.error('Failed to load lead'))
        .finally(() => setLoading(false));
    }
  }, [editId, isEdit]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEdit) {
        await leadService.update(editId, form);
        toast.success('Lead updated');
      } else {
        await leadService.create(form);
        toast.success('Lead created');
      }
      onClose();
      refreshList();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? 'Edit Lead' : 'Add Lead'}
      footer={
        <Button type="submit" variant="primary" onClick={handleSubmit} disabled={loading}>
          {loading ? 'Saving…' : isEdit ? 'Update' : 'Create'}
        </Button>
      }
    >
      <form onSubmit={handleSubmit}>
        <Input label="Name" name="name" value={form.name} onChange={handleChange} required />
        <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} required />
        <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
        <select name="source" value={form.source} onChange={handleChange} className="input">
          <option>Website</option>
          <option>Facebook</option>
          <option>Referral</option>
          <option>Walk-in</option>
          <option>Other</option>
        </select>
        <Input label="Assigned Executive" name="assignedExecutive" value={form.assignedExecutive} onChange={handleChange} />
        <select name="priority" value={form.priority} onChange={handleChange} className="input">
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <select name="stage" value={form.stage} onChange={handleChange} className="input">
          <option>New</option>
          <option>Contacted</option>
          <option>Interested</option>
          <option>Site Visit Scheduled</option>
          <option>Negotiation</option>
          <option>Converted</option>
          <option>Lost</option>
        </select>
        <textarea
          name="remarks"
          placeholder="Remarks"
          value={form.remarks}
          onChange={e => setForm(prev => ({ ...prev, remarks: e.target.value }))}
          className="textarea"
        />
      </form>
    </Modal>
  );
};

export default LeadForm;
