import { useEffect, useState } from "react";
import { CheckBoxes, Icons, SpinnerH, Switch } from 'fara-comp-react';
import { useAlertContext } from "@/context/AlertContext.jsx";
import { postCustomerApi } from "@/helpers/customer/postCustomer.api.js";
import { putCustomerApi } from "@/helpers/customer/putCustomer.api.js";
import UserAuotComplete from "@/components/users/UserAutoComplete/UserAutoComplete.jsx";

const days = [
    { _id: 'mo', name: 'Mo' },
    { _id: 'tu', name: 'Tu' },
    { _id: 'we', name: 'We' },
    { _id: 'th', name: 'Th' },
    { _id: 'fr', name: 'Fr' },
    { _id: 'sa', name: 'Sa' },
    { _id: 'su', name: 'Su' },
];
const zones = ['1', '2', '3', '4', '5', '6', '7', '8'];

const DcNew = ({ data, setModal, setCustomers }) => {

    const { showAlert } = useAlertContext();

    const [user, setUser] = useState(null);
    const [change, setChange] = useState(false);
    const [loading, setLoading] = useState(false);
    const [values, setValues] = useState({ sale: [], delivery: [], active: true, ...(data || {}) });

    const closed = () => setModal({ open: false, data: null, type: null });

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;
            setValues(pre => ({ ...pre, uid: user._id }));
        }; fetchData();
    }, [user]);

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setValues((prev) => ({ ...prev, [e.target.name]: value }));
        if (!change) setChange(true);
    };

    const handleDaysChange = (type, selectedDays) => {
        setValues((prev) => ({
            ...prev,
            [type]: selectedDays?.map((day) => day._id) || [],
        }));
        if (!change) setChange(true);
    };

    const selectedDays = (type) => days.filter((day) => values[type]?.includes(day._id));

    const handleSubmit = async () => {
        if (!change) return closed();
        setLoading(true);
        const customerValues = Object.fromEntries(
            Object.entries(values).filter(([key]) => !['_id', '__v', 'id'].includes(key)),
        );
        const response = data
            ? await putCustomerApi(data._id, customerValues)
            : await postCustomerApi(customerValues);
        if (response.status === 'success') {
            setCustomers((pre) => ({
                ...pre,
                docs: data
                    ? pre.docs.map((customer) => customer._id === data._id ? response.result : customer)
                    : [...pre.docs, response.result],
            }));
            showAlert(`Cliente ${data ? 'editado' : 'creado'}`);
            closed();
        } else showAlert(response.error, 'error');
        setLoading(false);
    };

    return (
        <div className="flex-col">

            <section className="flex-between">
                <h3 className="colb">{data ? 'Editar' : 'Crear'} cliente</h3>
                <Icons type='error' hover={true} size='25px' onClick={closed} />
            </section>

            <section className="flex gap-1 flex-wrap">

                <div className="flex-col">
                    <label className="pgray">
                        Nombre
                        <input type="text" name="name" placeholder="Nombre"
                            value={values.name || ''} onChange={handleChange}
                        />
                    </label>

                    <label className="pgray">
                        Email
                        <input type="email" name="email" placeholder="Email"
                            value={values.email || ''} onChange={handleChange}
                        />
                    </label>

                    <label className="pgray">
                        Teléfono
                        <input type="tel" name="phone" placeholder="Teléfono"
                            value={values.phone || ''} onChange={handleChange}
                        />
                    </label>

                    <label className="pgray">
                        Zona
                        <select name="area" value={values.area || ''} onChange={handleChange}>
                            <option value=''>Seleccionar zona</option>
                            {zones.map(zone => <option key={zone} value={zone}>Zona {zone}</option>)}
                        </select>
                    </label>
                </div>

                <div className="flex-col">
                    <label className="pgray">
                        Asociar usaurio
                        <UserAuotComplete setUser={setUser} selectedId={data ? data.uid : null}
                            style={{ height: '30px', placeholder: 'Asociar usuario' }}
                        />
                    </label>

                    <label className="pgray">
                        Dirección
                        <input type="text" name="address" placeholder="Dirección"
                            value={values.address || ''} onChange={handleChange}
                        />
                    </label>

                    <label className="pgray">
                        Observación
                        <textarea name="observation" placeholder="Observación" style={{ height: '90px' }}
                            value={values.observation || ''} onChange={handleChange}
                        />
                    </label>

                    <Switch
                        values={values}
                        setValues={setValues}
                        pre={true}
                        name="active"
                        activeColor="#2C5469"
                        setChange={setChange}
                        label="Cliente"
                        statusFalse="Inactivo"
                        statusTrue="Activo"
                    />
                </div>

            </section>

            <section className="flex-col-center gap-1 flex-wrap">
                <div className="flex-col">
                    <span className="pgray">Días de venta</span>
                    <CheckBoxes
                        labels={days}
                        selecteds={selectedDays('sale')}
                        multiSelect={true}
                        direction="row"
                        setType={(selected) => handleDaysChange('sale', selected)}
                        accentColor="#2C5469"
                    />
                </div>

                <div className="flex-col">
                    <span className="pgray">Días de delivery</span>
                    <CheckBoxes
                        labels={days}
                        selecteds={selectedDays('delivery')}
                        multiSelect={true}
                        direction="row"
                        setType={(selected) => handleDaysChange('delivery', selected)}
                        accentColor="#2C5469"
                    />
                </div>
            </section>

            <button className="btn btnA btn-center" disabled={loading}
                onClick={handleSubmit}
            >
                {loading
                    ? <SpinnerH color='white' />
                    : !change ? 'Cerrar' : data ? 'Editar' : 'Crear'
                }
            </button>
        </div>
    );
};

export default DcNew;
