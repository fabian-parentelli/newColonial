import { useEffect, useState } from 'react';
import { useAlertContext } from '@/context/AlertContext.jsx';
import { getDailyWhatsAppApi } from '@/helpers/whatsapp/getDailyWhatsApp.api.js';
import { putWhatsAppResponseApi } from '@/helpers/whatsapp/putWhatsAppResponse.api.js';

const formatTime = date => date ? new Date(date).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }) : '-';

const DmaWhatsApp = ({ area }) => {
    const { showAlert } = useAlertContext();
    const [records, setRecords] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const response = await getDailyWhatsAppApi(area);
            if (response.status === 'success') setRecords(response.result || []);
            else showAlert(response.error, 'error');
        };
        fetchData();
    }, [area]);

    const handleResponse = async (record, responded) => {
        const response = await putWhatsAppResponseApi(record._id, responded);
        if (response.status !== 'success') {
            showAlert(response.error, 'error');
            return;
        }
        setRecords(current => current.map(item => item._id === record._id
            ? { ...item, responded, respondedAt: responded ? new Date().toISOString() : null }
            : item));
    };

    return (
        <div className="table-container bgdash">
            <table>
                <thead>
                    <tr>
                        <th>Cliente</th>
                        <th>Teléfono</th>
                        <th>Envío 10:00</th>
                        <th>Respondió</th>
                        <th>Seguimiento 18:00</th>
                    </tr>
                </thead>
                <tbody className="pblue">
                    {records.map(record => (
                        <tr key={record._id}>
                            <td>{record.customerName}</td>
                            <td>{record.phone}</td>
                            <td>{formatTime(record.morningSentAt)}</td>
                            <td>
                                <input
                                    type="checkbox"
                                    style={{ width: '16px', height: '16px', margin: 0 }}
                                    checked={Boolean(record.responded)}
                                    onChange={event => handleResponse(record, event.target.checked)}
                                />
                            </td>
                            <td>{formatTime(record.afternoonSentAt)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {!records.length && <p className='mt-1'>No hay clientes de venta para hoy.</p>}
        </div>
    );
};

export default DmaWhatsApp;