import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { getSwappableSlots, createSwapRequest } from '../services/swaps';
import { getMyEvents } from '../services/events';
import '../styles/Marketplace.css';

export default function Marketplace() {
  const { user } = useContext(AuthContext);
  const [slots, setSlots] = useState([]);
  const [mySwappableSlots, setMySwappableSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSwapModal, setShowSwapModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [slotsData, myEvents] = await Promise.all([
        getSwappableSlots(),
        getMyEvents()
      ]);
      setSlots(slotsData);
      setMySwappableSlots(myEvents.filter(event => event.status === 'SWAPPABLE'));
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRequestSwap = (slot) => {
    setSelectedSlot(slot);
    setShowSwapModal(true);
  };

  const handleSubmitSwap = async (mySlotId) => {
    try {
      await createSwapRequest({
        mySlotId,
        theirSlotId: selectedSlot._id
      });
      setShowSwapModal(false);
      setSelectedSlot(null);
      fetchData();
      alert('Swap request sent successfully!');
    } catch (error) {
      console.error('Error creating swap request:', error);
      alert('Error sending swap request');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return <div className="loading">Loading available slots...</div>;
  }

  return (
    <div className="marketplace-container">
      <div className="marketplace-header">
        <h1>Available Slots</h1>
        <p>Swap your swappable slots with other users</p>
      </div>

      <div className="slots-grid">
        {slots.length === 0 ? (
          <div className="no-slots">
            <p>No available slots found from other users.</p>
          </div>
        ) : (
          slots.map((slot) => (
            <div key={slot._id} className="slot-card">
              <div className="slot-header">
                <h3>{slot.title}</h3>
                <span className="slot-owner">by {slot.owner?.name || 'Unknown User'}</span>
              </div>
              {slot.description && (
                <p className="slot-description">{slot.description}</p>
              )}
              <div className="slot-times">
                <div className="time-slot">
                  <strong>Start:</strong> {formatDate(slot.startTime)}
                </div>
                <div className="time-slot">
                  <strong>End:</strong> {formatDate(slot.endTime)}
                </div>
              </div>
              <button
                className="btn-primary"
                onClick={() => handleRequestSwap(slot)}
                disabled={mySwappableSlots.length === 0}
              >
                Request Swap
              </button>
            </div>
          ))
        )}
      </div>

      {showSwapModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Select Your Slot to Swap</h3>
              <button onClick={() => setShowSwapModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <p>You're requesting to swap with:</p>
              <div className="selected-slot-info">
                <strong>{selectedSlot.title}</strong>
                <br />
                {formatDate(selectedSlot.startTime)} - {formatDate(selectedSlot.endTime)}
              </div>
              
              <div className="my-slots-list">
                <h4>Your Swappable Slots:</h4>
                {mySwappableSlots.length === 0 ? (
                  <p>You have no swappable slots. Mark some events as swappable first.</p>
                ) : (
                  mySwappableSlots.map((slot) => (
                    <div key={slot._id} className="my-slot-item">
                      <div className="slot-info">
                        <strong>{slot.title}</strong>
                        <br />
                        {formatDate(slot.startTime)} - {formatDate(slot.endTime)}
                      </div>
                      <button
                        className="btn-success"
                        onClick={() => handleSubmitSwap(slot._id)}
                      >
                        Select This Slot
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}