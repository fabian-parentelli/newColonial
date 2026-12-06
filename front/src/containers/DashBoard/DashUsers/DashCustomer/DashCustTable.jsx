import { Icons, Tooltip } from 'fara-comp-react';
import { deleteCustomerApi } from '@/helpers/customer/deleteCustomer.api.js';
import { useAlertContext } from '@/context/AlertContext.jsx';

const DashCustTable = ({ customers, setModal, setCustomers, pref }) => {
    const { showAlert } = useAlertContext();

    const handleDelete = async customer => {
        if (!window.confirm(`¿Eliminar a ${customer.name}?`)) return;
        const response = await deleteCustomerApi(customer._id);
        if (response.status !== 'success') {
            showAlert(response.error, 'error');
            return;
        }
        setCustomers(current => ({ ...current, docs: current.docs.filter(item => item._id !== customer._id) }));
        showAlert('Cliente eliminado');
    };

    return (
        <div className="table-container" ref={pref}>
            <table>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Email</th>
                        <th>Teléfono</th>
                        <th>Zona</th>
                        <th>Dirección</th>
                        <th>Observación</th>
                        <th></th>
                        <th>Editar</th>
                        <th>Activo</th>
                        <th>Eliminar</th>
                    </tr>
                </thead>
                <tbody className="pblue">
                    {customers?.map(doc => (
                        <tr key={doc?._id}>
                            <td>{doc?.name}</td>
                            <td>{doc?.email}</td>
                            <td>{doc?.phone}</td>
                            <td>{doc?.area}</td>
                            <td>{doc?.address}</td>
                            <td>{doc?.observation}</td>
                            <td>
                                <Tooltip text='Usuario' backgroundColor='#234352' cursor='pointer'>
                                    <Icons type={doc?.uid ? 'user' : 'notuser'} size='20px'
                                        onClick={doc?.uid
                                            ? () => setModal({ open: true, data: doc.uid, type: 'user' })
                                            : () => null
                                        }
                                    />
                                </Tooltip>
                            </td>
                            <td>
                                <Tooltip text='Editar cliente' backgroundColor='#234352' cursor='pointer'>
                                    <Icons type='pencil' size='20px' hover={true}
                                        onClick={() => setModal({ open: true, data: doc, type: 'new-update' })}
                                    />
                                </Tooltip>
                            </td>
                            <td>{doc?.active ? 'Sí' : 'No'}</td>
                            <td>
                                <Tooltip text='Eliminar cliente' backgroundColor='#234352' cursor='pointer'>
                                    <Icons type='delete' size='20px' hover={true} onClick={() => handleDelete(doc)} />
                                </Tooltip>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default DashCustTable;
