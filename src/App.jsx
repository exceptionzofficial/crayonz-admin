import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Calendar, 
  MapPin, 
  Bell, 
  LayoutDashboard, 
  Settings, 
  Menu, 
  Search, 
  Clock, 
  AlertTriangle, 
  CheckCircle2,
  X,
  ChevronRight
} from 'lucide-react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState('');
  
  const [geofenceForm, setGeofenceForm] = useState({
    date: new Date().toISOString().split('T')[0],
    latitude: '11.251973',
    longitude: '77.973724',
    radius: '100',
    startTime: '09:00',
    endTime: '18:00',
    eventName: ''
  });

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const NavLink = ({ id, icon: Icon, label }) => (
    <li className="nav-item">
      <a 
        href="#" 
        className={`nav-link ${activeTab === id ? 'active' : ''}`}
        onClick={(e) => {
          e.preventDefault();
          setActiveTab(id);
          if (window.innerWidth <= 768) setIsSidebarOpen(false);
        }}
      >
        <Icon size={20} />
        <span>{label}</span>
      </a>
    </li>
  );

  return (
    <div className="admin-layout">
      {/* Sidebar Navigation */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-icon">C</div>
          <h2>Crayonz Admin</h2>
          <button className="mobile-close" onClick={toggleSidebar} style={{ display: window.innerWidth <= 768 ? 'block' : 'none', border: 'none', background: 'none', color: '#fff', marginLeft: 'auto' }}>
            <X size={24} />
          </button>
        </div>

        <ul className="nav-links">
          <NavLink id="dashboard" icon={LayoutDashboard} label="Dashboard" />
          <NavLink id="employees" icon={Users} label="Employees" />
          <NavLink id="geofencing" icon={MapPin} label="Geofencing" />
          <NavLink id="calendar" icon={Calendar} label="Event Calendar" />
          <NavLink id="alerts" icon={Bell} label="Notifications" />
          <NavLink id="settings" icon={Settings} label="Settings" />
        </ul>

        <div className="sidebar-footer">
          <div className="alert-badge warning">
            <AlertTriangle size={14} />
            <span>2 Missing Logs</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="top-header">
          <div className="header-left">
            <button className="mobile-menu-btn" onClick={toggleSidebar}>
              <Menu size={28} />
            </button>
            <div className="search-bar">
              <Search size={18} color="#94a3b8" />
              <input type="text" placeholder="Search events, employees..." />
            </div>
          </div>

          <div className="user-profile">
            <div className="notifications-icon">
              <Bell size={22} color="#94a3b8" />
              <span className="dot"></span>
            </div>
            <div className="user-info">
              <span className="user-name">Admin User</span>
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Avatar" className="avatar" />
            </div>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="dashboard-view">
            <div className="stats-grid">
              <div className="stat-card blue">
                <div className="stat-header">
                  <div className="stat-icon"><Users /></div>
                  <span className="stat-trend">+4%</span>
                </div>
                <div className="stat-info">
                  <h4>Total Employees</h4>
                  <h2>128</h2>
                </div>
              </div>
              <div className="stat-card purple">
                <div className="stat-header">
                  <div className="stat-icon"><Calendar /></div>
                  <span className="stat-trend">+12%</span>
                </div>
                <div className="stat-info">
                  <h4>Upcoming Events</h4>
                  <h2>14</h2>
                </div>
              </div>
              <div className="stat-card orange">
                <div className="stat-header">
                  <div className="stat-icon"><CheckCircle2 /></div>
                  <span className="stat-trend">98%</span>
                </div>
                <div className="stat-info">
                  <h4>Active Attendance</h4>
                  <h2>92</h2>
                </div>
              </div>
            </div>

            <div className="section-grid">
              <div className="glass-panel">
                <h3>Live Attendance Monitoring</h3>
                <div className="table-responsive">
                  <table className="custom-table">
                    <thead>
                      <tr>
                        <th>Employee</th>
                        <th>Location</th>
                        <th>Status</th>
                        <th>Check-in</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <div className="user-cell">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" alt="" />
                            <div>
                              <strong>John Doe</strong>
                              <span>Photographer</span>
                            </div>
                          </div>
                        </td>
                        <td>Main Branch</td>
                        <td><span className="badge success">Verified</span></td>
                        <td>09:05 AM</td>
                        <td><ChevronRight size={18} color="#94a3b8" /></td>
                      </tr>
                      <tr>
                        <td>
                          <div className="user-cell">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Jane" alt="" />
                            <div>
                              <strong>Jane Smith</strong>
                              <span>Event Manager</span>
                            </div>
                          </div>
                        </td>
                        <td>KSR College</td>
                        <td><span className="badge warning">Scanning</span></td>
                        <td>--:--</td>
                        <td><ChevronRight size={18} color="#94a3b8" /></td>
                      </tr>
                      <tr>
                        <td>
                          <div className="user-cell">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Mike" alt="" />
                            <div>
                              <strong>Mike Ross</strong>
                              <span>Legal Dept</span>
                            </div>
                          </div>
                        </td>
                        <td>Remote Site</td>
                        <td><span className="badge error">Outside Zone</span></td>
                        <td>09:20 AM</td>
                        <td><ChevronRight size={18} color="#94a3b8" /></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="glass-panel">
                <h3>Priority Alerts</h3>
                <div className="alert-list">
                  <div className="alert-card error">
                    <div className="alert-icon"><AlertTriangle color="#ef4444" size={20} /></div>
                    <div className="alert-content">
                      <h5>Critical Failure</h5>
                      <span>Mike Ross is 5km outside geofence.</span>
                    </div>
                  </div>
                  <div className="alert-card warning">
                    <div className="alert-icon"><Clock color="#f59e0b" size={20} /></div>
                    <div className="alert-content">
                      <h5>Delayed Arrival</h5>
                      <span>Jane Smith has not checked in yet.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'geofencing' && (
          <div className="glass-panel max-w-2xl">
            <h3>Assign Temporary Event Geofence</h3>
            <div className="geofence-form">
              <div className="input-group">
                <label>Target Employee</label>
                <select value={selectedEmployee} onChange={(e) => setSelectedEmployee(e.target.value)}>
                  <option value="">Select an employee...</option>
                  <option value="1">John Doe (Photographer)</option>
                  <option value="2">Jane Smith (Manager)</option>
                  <option value="3">Mike Ross (Legal)</option>
                </select>
              </div>

              <div className="input-group">
                <label>Event Name / Venue</label>
                <input 
                  type="text" 
                  placeholder="e.g. KSR College Wedding Hall" 
                  value={geofenceForm.eventName}
                  onChange={(e) => setGeofenceForm({...geofenceForm, eventName: e.target.value})}
                />
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label>Latitude</label>
                  <input type="text" value={geofenceForm.latitude} onChange={(e) => setGeofenceForm({...geofenceForm, latitude: e.target.value})} />
                </div>
                <div className="input-group">
                  <label>Longitude</label>
                  <input type="text" value={geofenceForm.longitude} onChange={(e) => setGeofenceForm({...geofenceForm, longitude: e.target.value})} />
                </div>
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label>Geofence Radius (meters)</label>
                  <input type="number" value={geofenceForm.radius} onChange={(e) => setGeofenceForm({...geofenceForm, radius: e.target.value})} />
                </div>
                <div className="input-group">
                  <label>Date</label>
                  <input type="date" value={geofenceForm.date} onChange={(e) => setGeofenceForm({...geofenceForm, date: e.target.value})} />
                </div>
              </div>

              <div className="form-row">
                <div className="input-group">
                  <label>Start Time</label>
                  <input type="time" value={geofenceForm.startTime} onChange={(e) => setGeofenceForm({...geofenceForm, startTime: e.target.value})} />
                </div>
                <div className="input-group">
                  <label>End Time</label>
                  <input type="time" value={geofenceForm.endTime} onChange={(e) => setGeofenceForm({...geofenceForm, endTime: e.target.value})} />
                </div>
              </div>

              <button className="btn-submit">CONFIRM & UPDATE ZONE</button>
            </div>
          </div>
        )}

        {/* Other tabs omitted for brevity, adding placeholders */}
        {activeTab !== 'dashboard' && activeTab !== 'geofencing' && (
          <div className="glass-panel">
            <h3>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Module</h3>
            <p style={{ color: 'var(--text-muted)' }}>This module is currently in development. Please check back later.</p>
          </div>
        )}
      </main>

      <style>{`
        .table-responsive { overflow-x: auto; }
        .custom-table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
        .custom-table th { text-align: left; padding: 12px; color: var(--text-muted); font-size: 0.8rem; border-bottom: 1px solid var(--border); }
        .custom-table td { padding: 16px 12px; border-bottom: 1px solid var(--border); }
        .user-cell { display: flex; align-items: center; gap: 12px; }
        .user-cell img { width: 35px; height: 35px; border-radius: 10px; }
        .user-cell strong { display: block; font-size: 0.9rem; }
        .user-cell span { font-size: 0.75rem; color: var(--text-muted); }
        .badge { padding: 4px 10px; border-radius: 20px; font-size: 0.7rem; font-weight: 700; }
        .badge.success { background: rgba(16, 185, 129, 0.1); color: #10b981; }
        .badge.warning { background: rgba(245, 158, 11, 0.1); color: #f59e0b; }
        .badge.error { background: rgba(239, 68, 68, 0.1); color: #ef4444; }
        .dot { position: absolute; top: 0; right: 0; width: 8px; height: 8px; background: var(--primary); border-radius: 50%; border: 2px solid var(--card-dark); }
        .notifications-icon { position: relative; cursor: pointer; }
        .user-info { display: flex; align-items: center; gap: 10px; }
        .user-name { font-weight: 600; font-size: 0.9rem; }
        .max-w-2xl { max-width: 800px; margin: 0 auto; }
      `}</style>
    </div>
  );
}

export default App;
