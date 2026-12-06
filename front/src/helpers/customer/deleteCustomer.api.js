import { apiFetch } from '../apiFetch.api.js';

const deleteCustomerApi = async id => apiFetch(`/api/customer/${id}`, { method: 'DELETE' });

export { deleteCustomerApi };
