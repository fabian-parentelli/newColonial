import { apiFetch } from '../apiFetch.api.js';

const putWhatsAppResponseApi = async (id, responded) => apiFetch(`/api/whatsapp/daily/${id}/response`, {
    method: 'PUT',
    body: JSON.stringify({ responded }),
});

export { putWhatsAppResponseApi };
