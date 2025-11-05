import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Team Meeting',
      description: 'Weekly team sync with product team',
      startTime: '2024-01-15T10:00',
      endTime: '2024-01-15T11:00',
      category: 'meeting',
      isSwappable: true,
      status: 'swappable'
    },
    {
      id: 2,
      title: 'Project Review',
      description: 'Q1 project presentation with stakeholders',
      startTime: '2024-01-15T14:00',
      endTime: '2024-01-15T15:30',
      category: 'work',
      isSwappable: false,
      status: 'busy'
    },
    {
      id: 3,
      title: 'Client Call',
      description: 'Monthly check-in with ABC Corp',
      startTime: '2024-01-16T09:00',
      endTime: '2024-01-16T10:00',
      category: 'meeting',
      isSwappable: true,
      status: 'swappable'
    }
  ]);

  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    startTime: '',
    endTime: '',
    category: 'work',
    isSwappable: false
  });

  const [editingEvent, setEditingEvent] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (editingEvent) {
      setEditingEvent(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    } else {
      setNewEvent(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleCreateEvent = (e) => {
    e.preventDefault();
    if (newEvent.title && newEvent.startTime && newEvent.endTime) {
      const event = {
        ...newEvent,
        id: Date.now(),
        status: newEvent.isSwappable ? 'swappable' : 'busy'
      };
      setEvents(prev => [...prev, event]);
      setNewEvent({
        title: '',
        description: '',
        startTime: '',
        endTime: '',
        category: 'work',
        isSwappable: false
      });
    }
  };

  const handleUpdateEvent = (e) => {
    e.preventDefault();
    if (editingEvent && editingEvent.title && editingEvent.startTime && editingEvent.endTime) {
      setEvents(prev => prev.map(event => 
        event.id === editingEvent.id 
          ? { 
              ...editingEvent,
              status: editingEvent.isSwappable ? 'swappable' : 'busy'
            }
          : event
      ));
      setEditingEvent(null);
    }
  };

  const handleEdit = (event) => {
    setEditingEvent({ ...event });
  };

  const handleDelete = (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents(prev => prev.filter(event => event.id !== eventId));
    }
  };

  const cancelEdit = () => {
    setEditingEvent(null);
  };

  const toggleSwappable = (eventId) => {
    setEvents(prev => prev.map(event => 
      event.id === eventId 
        ? { 
            ...event, 
            isSwappable: !event.isSwappable,
            status: !event.isSwappable ? 'swappable' : 'busy'
          }
        : event
    ));
  };

  const formatTime = (dateTime) => {
    return new Date(dateTime).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDate = (dateTime) => {
    return new Date(dateTime).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const getCategoryIcon = (category) => {
    const icons = {
      work: '💼',
      meeting: '👥',
      personal: '👤',
      urgent: '🚨'
    };
    return icons[category] || '📅';
  };

  const getCategoryColor = (category) => {
    const colors = {
      work: '#3B82F6',
      meeting: '#8B5CF6',
      personal: '#10B981',
      urgent: '#EF4444'
    };
    return colors[category] || '#6B7280';
  };

  const filteredEvents = events.filter(event => {
    if (activeTab === 'all') return true;
    if (activeTab === 'swappable') return event.isSwappable;
    if (activeTab === 'busy') return !event.isSwappable;
    return true;
  });

  const stats = {
    total: events.length,
    swappable: events.filter(e => e.isSwappable).length,
    busy: events.filter(e => !e.isSwappable).length
  };

  return (
    <div className="dashboard">
      {/* Header Section */}
      <div className="dashboard-header">
        <div className="header-content">
          <h1 className="welcome-title">My Schedule</h1>
          <p className="welcome-subtitle">
            Welcome back, <span className="user-highlight">{user?.email}</span>! Manage your time slots and availability.
          </p>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <div className="stat-number">{stats.total}</div>
            <div className="stat-label">Total Events</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{stats.swappable}</div>
            <div className="stat-label">Swappable</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{stats.busy}</div>
            <div className="stat-label">Busy</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Left Sidebar - Create/Edit Event Form */}
        <div className="sidebar">
          <div className="form-card">
            <div className="form-header">
              <h2>{editingEvent ? 'Edit Event' : 'Create New Event'}</h2>
              <div className="form-icon">{editingEvent ? '✏️' : '📅'}</div>
            </div>
            
            <form onSubmit={editingEvent ? handleUpdateEvent : handleCreateEvent} className="event-form">
              <div className="form-group">
                <label className="form-label">
                  Event Title <span className="required">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  className="form-input"
                  placeholder="Enter event title"
                  value={editingEvent ? editingEvent.title : newEvent.title}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  className="form-textarea"
                  placeholder="Enter event description"
                  rows="3"
                  value={editingEvent ? editingEvent.description : newEvent.description}
                  onChange={handleInputChange}
                />
              </div>

              {/* <div className="form-row"> */}
                <div className="form-group">
                  <label className="form-label">
                    Start Time <span className="required">*</span>
                  </label>
                  <input
                    type="datetime-local"
                    name="startTime"
                    className="form-input"
                    value={editingEvent ? editingEvent.startTime : newEvent.startTime}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">
                    End Time <span className="required">*</span>
                  </label>
                  <input
                    type="datetime-local"
                    name="endTime"
                    className="form-input"
                    value={editingEvent ? editingEvent.endTime : newEvent.endTime}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              {/* </div> */}

              <div className="form-group">
                <label className="form-label">Category</label>
                <div className="category-selector">
                  {['work', 'meeting', 'personal', 'urgent'].map(category => (
                    <label key={category} className="category-option">
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={(editingEvent ? editingEvent.category : newEvent.category) === category}
                        onChange={handleInputChange}
                        className="category-input"
                      />
                      <span 
                        className="category-label"
                        style={{ 
                          borderColor: getCategoryColor(category),
                          backgroundColor: (editingEvent ? editingEvent.category : newEvent.category) === category ? getCategoryColor(category) + '20' : 'transparent'
                        }}
                      >
                        <span className="category-icon">{getCategoryIcon(category)}</span>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="checkbox-container">
                  <input
                    type="checkbox"
                    name="isSwappable"
                    checked={editingEvent ? editingEvent.isSwappable : newEvent.isSwappable}
                    onChange={handleInputChange}
                    className="checkbox-input"
                  />
                  <span className="checkmark"></span>
                  <span className="checkbox-text">
                    Make this slot swappable
                    <span className="checkbox-help">Other users can request to swap this time slot</span>
                  </span>
                </label>
              </div>

              <div className="form-actions">
                <button type="submit" className="create-event-btn">
                  <span className="btn-icon">{editingEvent ? '💾' : '➕'}</span>
                  {editingEvent ? 'Update Event' : 'Create Event'}
                </button>
                {editingEvent && (
                  <button 
                    type="button" 
                    className="cancel-btn"
                    onClick={cancelEdit}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Right Content - Events List */}
        <div className="main-content">
          <div className="content-card">
            <div className="content-header">
              <h2>My Events</h2>
              <div className="view-tabs">
                <button 
                  className={`tab ${activeTab === 'all' ? 'active' : ''}`}
                  onClick={() => setActiveTab('all')}
                >
                  All Events
                </button>
                <button 
                  className={`tab ${activeTab === 'swappable' ? 'active' : ''}`}
                  onClick={() => setActiveTab('swappable')}
                >
                  Swappable
                </button>
                <button 
                  className={`tab ${activeTab === 'busy' ? 'active' : ''}`}
                  onClick={() => setActiveTab('busy')}
                >
                  Busy
                </button>
              </div>
            </div>

            <div className="events-container">
              {filteredEvents.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📅</div>
                  <h3>No events found</h3>
                  <p>Create your first event or adjust your filters</p>
                </div>
              ) : (
                <div className="events-grid">
                  {filteredEvents.map(event => (
                    <div key={event.id} className="event-card">
                      <div 
                        className="event-color-strip"
                        style={{ backgroundColor: getCategoryColor(event.category) }}
                      ></div>
                      
                      <div className="event-header">
                        <div className="event-category">
                          <span 
                            className="category-badge"
                            style={{ backgroundColor: getCategoryColor(event.category) + '20', color: getCategoryColor(event.category) }}
                          >
                            <span className="category-icon">{getCategoryIcon(event.category)}</span>
                            {event.category}
                          </span>
                        </div>
                        <div className="event-actions">
                          <div className="action-buttons">
                            <button
                              className="action-btn edit-btn"
                              onClick={() => handleEdit(event)}
                              title="Edit event"
                            >
                              <span className="btn-icon">✏️</span>
                            </button>
                            <button
                              className="action-btn delete-btn"
                              onClick={() => handleDelete(event.id)}
                              title="Delete event"
                            >
                              <span className="btn-icon">🗑️</span>
                            </button>
                            <button
                              className={`swappable-toggle ${event.isSwappable ? 'active' : ''}`}
                              onClick={() => toggleSwappable(event.id)}
                              title={event.isSwappable ? 'Make busy' : 'Make swappable'}
                            >
                              <span className="toggle-track">
                                <span className="toggle-thumb"></span>
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="event-content">
                        <h3 className="event-title">{event.title}</h3>
                        {event.description && (
                          <p className="event-description">{event.description}</p>
                        )}
                      </div>

                      <div className="event-footer">
                        <div className="event-time">
                          <span className="time-icon">🕐</span>
                          <div className="time-details">
                            <div className="time-range">
                              {formatTime(event.startTime)} - {formatTime(event.endTime)}
                            </div>
                            <div className="time-date">
                              {formatDate(event.startTime)}
                            </div>
                          </div>
                        </div>
                        <div className="event-status">
                          <span className={`status-badge ${event.status}`}>
                            {event.isSwappable ? '🔄 Swappable' : '🔒 Busy'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;