import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { FiArrowLeft } from 'react-icons/fi';
import '../../styles/Forms.css';

export const CarrierForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { carriers, addCarrier, updateCarrier } = useApp();

  const equipmentOptions = ['Dry Van', 'Reefer', 'Flatbed', 'Tank', 'Specialized'];

  const [formData, setFormData] = useState({
    companyName: '',
    mcNumber: '',
    dotNumber: '',
    address: '',
    phone: '',
    email: '',
    equipmentType: [],
    status: 'Active',
    internalNotes: '',
    documents: []
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      const carrier = carriers.find(c => c.id === id);
      if (carrier) {
        setFormData({
          companyName: carrier.companyName,
          mcNumber: carrier.mcNumber,
          dotNumber: carrier.dotNumber,
          address: carrier.address,
          phone: carrier.phone,
          email: carrier.email,
          equipmentType: carrier.equipmentType,
          status: carrier.status,
          internalNotes: carrier.internalNotes,
          documents: carrier.documents || []
        });
      }
    }
  }, [id, carriers]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
    if (!formData.mcNumber.trim()) newErrors.mcNumber = 'MC Number is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    if (formData.equipmentType.length === 0) newErrors.equipmentType = 'Select at least one equipment type';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleEquipmentToggle = (equipment) => {
    setFormData(prev => ({
      ...prev,
      equipmentType: prev.equipmentType.includes(equipment)
        ? prev.equipmentType.filter(e => e !== equipment)
        : [...prev.equipmentType, equipment]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      if (id) {
        updateCarrier(id, formData);
      } else {
        addCarrier(formData);
      }
      navigate('/carriers');
    } catch (error) {
      setErrors({ submit: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-page">
      <div className="form-header">
        <button onClick={() => navigate('/carriers')} className="btn-back">
          <FiArrowLeft size={20} />
          Back to Carriers
        </button>
        <h1>{id ? 'Edit Carrier' : 'Add New Carrier'}</h1>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="data-form">
          {errors.submit && <div className="error-message">{errors.submit}</div>}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="companyName">Company Name *</label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                value={formData.companyName}
                onChange={handleChange}
                className={errors.companyName ? 'input-error' : ''}
              />
              {errors.companyName && <span className="field-error">{errors.companyName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="mcNumber">MC Number *</label>
              <input
                id="mcNumber"
                name="mcNumber"
                type="text"
                value={formData.mcNumber}
                onChange={handleChange}
                className={errors.mcNumber ? 'input-error' : ''}
              />
              {errors.mcNumber && <span className="field-error">{errors.mcNumber}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="dotNumber">DOT Number</label>
              <input
                id="dotNumber"
                name="dotNumber"
                type="text"
                value={formData.dotNumber}
                onChange={handleChange}
              />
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
              <label htmlFor="address">Address</label>
              <input
                id="address"
                name="address"
                type="text"
                value={formData.address}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group full">
            <label>Equipment Type * {errors.equipmentType && <span className="field-error">{errors.equipmentType}</span>}</label>
            <div className="checkbox-group">
              {equipmentOptions.map(equipment => (
                <label key={equipment} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'normal', margin: 0 }}>
                  <input
                    type="checkbox"
                    checked={formData.equipmentType.includes(equipment)}
                    onChange={() => handleEquipmentToggle(equipment)}
                  />
                  {equipment}
                </label>
              ))}
            </div>
          </div>

          <div className="form-row form-row.full">
            <div className="form-group">
              <label htmlFor="internalNotes">Internal Notes</label>
              <textarea
                id="internalNotes"
                name="internalNotes"
                value={formData.internalNotes}
                onChange={handleChange}
                placeholder="Add any internal notes about this carrier"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" onClick={() => navigate('/carriers')} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn btn-primary">
              {loading ? 'Saving...' : id ? 'Update Carrier' : 'Add Carrier'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CarrierForm;
