import React, { useState } from 'react';
import { enquiryAPI } from '../utils/api';
import '../styles/EnquiryForm.css';

const EnquiryForm = ({ onSuccess, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [enquiryForm, setEnquiryForm] = useState({
    studentName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    course: '',
    qualification: '',
    Undergradute: '',
    postgradute: '',
    message: '',
    
  });

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError('');
      await enquiryAPI.create(enquiryForm);
      alert('Enquiry submitted successfully!');
      setEnquiryForm({
        studentName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        course: '',
        qualification: '',
        Undergradute: '',
        postgradute: '',
        message: ''
      });
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit enquiry');
    } finally {
      setLoading(false);
    }
  };

  return (
    
    <div className="enquiry-form-container container">
      <div className="enquiry-form-header">
        <h2>New Enquiry</h2>
        <p>Submit a new student enquiry</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div>
      <div   className="enquiry-form-card">
        <div className="enquiry-form">
          <div className="form-grid">
            <div className="form-field">
              <label>
                Student Name <span className="required">*</span>
              </label>
              <input
                type="text"
                value={enquiryForm.studentName}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, studentName: e.target.value})}
                placeholder="Enter student name"
              />
            </div>

            <div className="form-field">
              <label>
                parent Name <span className="required">*</span>
              </label>
              <input
                type="text"
                value={enquiryForm.parentName}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, parentName: e.target.value})}
                placeholder="Enter student name"
              />
            </div>
            <div className="form-field">
              <label>
                Email <span className="required">*</span>
              </label>
              <input
                type="email"
                value={enquiryForm.email}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value})}
                placeholder="student@email.com"
              />
            </div>
           
            <div className="form-field">
              <label>
                Phone <span className="required">*</span>
              </label>
              <input
                type="tel"
                value={enquiryForm.phone}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value})}
                placeholder="+91 98765 43210"
              />
            </div>
          
             <div className="form-group">
            <label className="form-label">
              <span className="label-icon">🎂</span>
              Date of Birth
            </label>
            <input
              type="date"
              name="dateOfBirth"
              value={enquiryForm.dateOfBirth}
              onChange={(e) => setEnquiryForm({ ...enquiryForm, dateOfBirth: e.target.value})}
               />
          </div>
        

            <div className="form-field">
              <label>
                Course Interested <span className="required">*</span>
              </label>
              <select
                value={enquiryForm.course}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, course: e.target.value})}
              >
                <option value="">Select course</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Engineering">Engineering</option>
                <option value="Business Management">Business Management</option>
                <option value="Medicine">Medicine</option>
                <option value="Arts">Arts</option>
                <option value="Law">Law</option>
              </select>
            </div>
            
            
            <div className="form-field full-width">
              <label>
                Qualification <span className="required">*</span>
              </label>
              <input
                type="text"
                value={enquiryForm.qualification}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, qualification: e.target.value})}
                placeholder="e.g., 12th Grade, Bachelor's Degree"
              />
            </div>
            
             
             
             <div className="form-field full-width">
              <label>
                <span className="label-icon">📚Undergraduate</span>
              </label>
               <select>
                name="📚Undergraduate"
                value={enquiryForm.course}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, Undergraduate: e.target.value})}
                <option value="Computer Science">Computer Science</option>
                <option value="Business Administration">Business Administration</option>
                <option value="Engineering">Engineering</option>
                <option value="Medicine">Medicine</option>
                <option value="Law">Law</option>
                <option value="Arts & Humanities">Arts & Humanities</option>
                <option value="Natural Sciences">Natural Sciences</option>
                <option value="Social Sciences">Social Sciences</option>
                </select>
           
             
          
             <div className="form-field full-width">
              <label>
                <span className="label-icon">📚postgraduate</span>
              </label>
              <select>
                name="postgraduate"
                value={enquiryForm.course}
               onChange={(e) => setEnquiryForm({ ...enquiryForm, UndergraduateUndergraduate: e.target.value })}
                <option value="Computer Science">Computer Science</option>
                <option value="Business Administration">Business Administration</option>
                <option value="Engineering">Engineering</option>
                <option value="Medicine">Medicine</option>
                <option value="Law">Law</option>
                <option value="Arts & Humanities">Arts & Humanities</option>
                <option value="Natural Sciences">Natural Sciences</option>
                <option value="Social Sciences">Social Sciences</option>
                </select>
            </div>
           
            <div className="form-field full-width">
              <label>Message</label>
              <textarea
                value={enquiryForm.message}
                onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                placeholder="Any additional information or questions..."
              ></textarea>
            </div>
          
          <div className="form-actions">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="submit-btn"
            >
              {loading ? 'Submitting...' : 'Submit Enquiry'}
            </button>
            <button onClick={onCancel} className="cancel-btn">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
    </div>
    </div>
   );
};
export default EnquiryForm;