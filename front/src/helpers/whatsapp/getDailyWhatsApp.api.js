import { apiFetch } from '../apiFetch.api.js';

const getDailyWhatsAppApi = async area => apiFetch(`/api/whatsapp/daily${area ? `?area=${area}` : ''}`);

export { getDailyWhatsAppApi };
