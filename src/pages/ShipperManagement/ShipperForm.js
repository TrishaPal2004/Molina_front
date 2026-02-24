import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { FiArrowLeft } from 'react-icons/fi';
import '../../styles/Forms.css';

export const ShipperForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { shippers, addShipper, updateShipper } = useApp();

  const [formData, setFormData] = useState({
    shipperName: '',
    primaryContact: '',
    phone: '',
    email: '',
    address: '',
    specialRequirements: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      const shipper = shippers.find(s => s.id === id);
      if (shipper) {
        setFormData({
          shipperName: shipper.shipperName,
          primaryContact: shipper.primaryContact,
          phone: shipper.phone,
          email: shipper.email,
          address: shipper.address,
          specialRequirements: shipper.specialRequirements,
          notes: shipper.notes
        });
      }
    }
  }, [id, shippers]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.shipperName.trim()) newErrors.shipperName = 'Shipper name is required';
    if (!formData.primaryContact.trim()) newErrors.primaryContact = 'Primary contact is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      if (id) {
        updateShipper(id, formData);
      } else {
        addShipper(formData);
      }
      navigate('/shippers');
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-header">
        <button onClick={() => navigate('/shippers')} className="btn-back">
          <FiArrowLeft size={20} />
          Back to Shippers
        </button>
        <h1>{id ? 'Edit Shipper' : 'Add New Shipper'}</h1>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="data-form">
          {errors.submit && <div className="error-message">{errors.submit}</div>}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="shipperName">Shipper Name *</label>
              <input
                id="shipperName"
                name="shipperName"
                type="text"
                value={formData.shipperName}
                onChange={handleChange}
                className={errors.shipperName ? 'input-error' : ''}
              />
              {errors.shipperName && <span className="field-error">{errors.shipperName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="primaryContact">Primary Contact *</label>
              <input
                id="primaryContact"
                name="primaryContact"
                type="text"
                value={formData.primaryContact}
                onChange={handleChange}
                className={errors.primaryContact ? 'input-error' : ''}
              />
              {errors.primaryContact && <span className="field-error">{errors.primaryContact}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className={errors.email ? 'input-error' : ''}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone *</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                className={errors.phone ? 'input-error' : ''}
              />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>
          </div>

          <div className="form-row form-row.full">
            <div className="form-group">
              <label htmlFor="address">Address *</label>
              <input
                id="address"
                name="address"
                type="text"
                value={formData.address}
                onChange={handleChange}
                className={errors.address ? 'input-error' : ''}
              />
              {errors.address && <span className="field-error">{errors.address}</span>}
            </div>
          </div>

          <div className="form-row form-row.full">
            <div className="form-group">
              <label htmlFor="specialRequirements">Special Requirements</label>
              <textarea
                id="specialRequirements"
                name="specialRequirements"
                value={formData.specialRequirements}
                onChange={handleChange}
                placeholder="e.g., Temperature controlled, Hazmat handling, etc."
              />
            </div>
          </div>

          <div className="form-row form-row.full">
            <div className="form-group">
              <label htmlFor="notes">Notes</label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Add any additional notes about this shipper"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={() => navigate('/shippers')} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn btn-primary">
              {loading ? 'Saving...' : id ? 'Update Shipper' : 'Add Shipper'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ShipperForm;
