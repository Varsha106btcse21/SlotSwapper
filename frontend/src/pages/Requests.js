import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getMyRequests, respondToSwap } from '../services/swaps';
import '../styles/Requests.css';

export default function Requests() {
  const { user } = useContext(AuthContext);
  const [requests, setRequests] = useState({ incoming: [], outgoing: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const requestsData = await getMyRequests();
      setRequests(requestsData);
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRespond = async (requestId, accepted) => {
    try {
      await respondToSwap(requestId, accepted);
      fetchRequests();
      alert(`Swap request ${accepted ? 'accepted' : 'rejected'}!`);
    } catch (error) {
      console.error('Error responding to swap:', error);
      alert('Error processing swap response');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return <div className="loading">Loading swap requests...</div>;
  }

  return (
    <div className="requests-container">
      <div className="requests-header">
        <h1>Swap Requests</h1>
      </div>

      <div className="requests-sections">
        {/* Incoming Requests */}
        <div className="requests-section">
          <h2>Incoming Requests</h2>
          {requests.incoming.length === 0 ? (
            <p className="no-requests">No incoming swap requests.</p>
          ) : (
            requests.incoming.map((request) => (
              <div key={request._id} className="request-card">
                <div className="request-info">
                  <h4>Swap Request</h4>
                  <div className="slot-details">
                    <div className="slot-offered">
                      <strong>They're offering:</strong>
                      <br />
                      {request.requesterSlot.title}
                      <br />
                      {formatDate(request.requesterSlot.startTime)} - {formatDate(request.requesterSlot.endTime)}
                    </div>
                    <div className="swap-arrow">⇄</div>
                    <div className="slot-requested">
                      <strong>For your:</strong>
                      <br />
                      {request.requestedSlot.title}
                      <br />
                      {formatDate(request.requestedSlot.startTime)} - {formatDate(request.requestedSlot.endTime)}
                    </div>
                  </div>
                  <div className="requester-info">
                    From: {request.requester?.name || 'Unknown User'}
                  </div>
                </div>
                <div className="request-actions">
                  <button
                    className="btn-success"
                    onClick={() => handleRespond(request._id, true)}
                  >
                    Accept
                  </button>
                  <button
                    className="btn-danger"
                    onClick={() => handleRespond(request._id, false)}
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Outgoing Requests */}
        <div className="requests-section">
          <h2>Outgoing Requests</h2>
          {requests.outgoing.length === 0 ? (
            <p className="no-requests">No outgoing swap requests.</p>
          ) : (
            requests.outgoing.map((request) => (
              <div key={request._id} className="request-card">
                <div className="request-info">
                  <h4>Your Swap Request</h4>
                  <div className="slot-details">
                    <div className="slot-offered">
                      <strong>You offered:</strong>
                      <br />
                      {request.requesterSlot.title}
                      <br />
                      {formatDate(request.requesterSlot.startTime)} - {formatDate(request.requesterSlot.endTime)}
                    </div>
                    <div className="swap-arrow">⇄</div>
                    <div className="slot-requested">
                      <strong>For their:</strong>
                      <br />
                      {request.requestedSlot.title}
                      <br />
                      {formatDate(request.requestedSlot.startTime)} - {formatDate(request.requestedSlot.endTime)}
                    </div>
                  </div>
                  <div className="request-status">
                    Status: <span className={`status-${request.status.toLowerCase()}`}>
                      {request.status}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}