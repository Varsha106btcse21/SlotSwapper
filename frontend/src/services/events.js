import API from './api';

export const getMyEvents = async () => {
  const response = await API.get('/events/my-events');
  return response.data;
};

export const createEvent = async (eventData) => {
  const response = await API.post('/events', eventData);
  return response.data;
};

export const updateEventStatus = async (eventId, status) => {
  const response = await API.patch(`/events/${eventId}`, { status });
  return response.data;
};

export const deleteEvent = async (eventId) => {
  const response = await API.delete(`/events/${eventId}`);
  return response.data;
};