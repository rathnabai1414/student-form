import React, { useState, useEffect, useCallback } from 'react';
import { Download, FileText, Search, Filter } from 'lucide-react';
import { enquiryAPI } from '../utils/api';
import { exportToCSV, exportToText } from '../utils/exportUtils';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [filteredEnquiries, setFilteredEnquiries] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, contacted: 0, completed: 0 });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadEnquiries();
    loadStats();
  }, []);

  // 🔥 FIXED: useCallback prevents re-creating the function on every render
  const filterEnquiries = useCallback(() => {
    let filtered = [...enquiries];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(e =>
        e.studentName.toLowerCase().includes(term) ||
        e.email.toLowerCase().includes(term) ||
        e.course.toLowerCase().includes(term)
      );
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(e => e.status === filterStatus);
    }

    setFilteredEnquiries(filtered);
  }, [enquiries, searchTerm, filterStatus]);

  // Runs when dependencies change
  useEffect(() => {
    filterEnquiries();
  }, [filterEnquiries]);

  const loadEnquiries = async () => {
    try {
      setLoading(true);
      const data = await enquiryAPI.getAll();
      setEnquiries(data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load enquiries');
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const data = await enquiryAPI.getStats();
      setStats(data);
    } catch (err) {
      console.error('Failed to load stats:', err);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await enquiryAPI.update(id, { status: newStatus });
      await loadEnquiries();
      await loadStats();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    }
  };

  return (
    <div className="dashboard-container container">
      <div className="dashboard-header">
        <h2>Enquiry Dashboard</h2>
        <p>Manage and track all student enquiries</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card blue">
          <div className="stat-label">Total Enquiries</div>
          <div className="stat-value">{stats.total}</div>
        </div>
        <div className="stat-card yellow">
          <div className="stat-label">Pending</div>
          <div className="stat-value">{stats.pending}</div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Contacted</div>
          <div className="stat-value">{stats.contacted}</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-label">Completed</div>
          <div className="stat-value">{stats.completed}</div>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="dashboard-content">
        <div className="controls-bar">
          <div className="search-wrapper">
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Search by name, email, or course..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="filter-wrapper">
            <Filter className="filter-icon" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="contacted">Contacted</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div className="export-buttons">
            <button
              onClick={() => exportToCSV(filteredEnquiries)}
              className="export-btn csv"
            >
              <Download />
              CSV
            </button>
            <button
              onClick={() => exportToText(filteredEnquiries)}
              className="export-btn txt"
            >
              <FileText />
              TXT
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading-spinner">Loading...</div>
        ) : (
          <div className="table-wrapper">
            <table className="enquiry-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Contact</th>
                  <th>Course</th>
                  <th>Qualification</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEnquiries.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="no-data">
                      No enquiries found
                    </td>
                  </tr>
                ) : (
                  filteredEnquiries.map((e) => (
                    <tr key={e._id}>
                      <td>
                        <div className="student-name">{e.studentName}</div>
                      </td>
                      <td>
                        <div className="contact-info">
                          <div className="contact-email">{e.email}</div>
                          <div className="contact-phone">{e.phone}</div>
                        </div>
                      </td>
                      <td>{e.course}</td>
                      <td>{e.qualification}</td>
                      <td>
                        <select
                          value={e.status}
                          onChange={(ev) => updateStatus(e._id, ev.target.value)}
                          className={`status-badge ${e.status}`}
                        >
                          <option value="pending">Pending</option>
                          <option value="contacted">Contacted</option>
                          <option value="completed">Completed</option>
                        </select>
                      </td>
                      <td>{new Date(e.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button
                          onClick={() => alert(`Message: ${e.message || 'No message'}`)}
                          className="view-details-btn"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
