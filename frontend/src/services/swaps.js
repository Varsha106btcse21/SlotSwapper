import API from './api';

export const getSwappableSlots = async () => {
  const response = await API.get('/swaps/swappable-slots');
  return response.data;
};

export const createSwapRequest = async (swapData) => {
  const response = await API.post('/swaps/request', swapData);
  return response.data;
};

export const respondToSwap = async (requestId, accepted) => {
  const response = await API.post(`/swaps/response/${requestId}`, { accepted });
  return response.data;
};

export const getMyRequests = async () => {
  const response = await API.get('/swaps/my-requests');
  return response.data;
};