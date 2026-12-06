import { apiFetch } from '../apiFetch.api.js';

const putCustomerApi = async (id, customer) => {
    return await apiFetch(`/api/customer/${id}`, {
        method: 'PUT',
        body: JSON.stringify(customer),
    });
};

export { putCustomerApi };
