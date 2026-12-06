import { Icons, Tooltip, Print } from 'fara-comp-react';

const DashCustFilter = ({ query, setQuery, pref, setModal }) => {

    const zones = ['1', '2', '3', '4', '5', '6', '7', '8'];
    
    return (
        <div className="bgdash flex-between">

            <h3 className='colb'>Clientes</h3>

            <section className='flex-line'>

                <select
                    style={{ maxWidth: '150px' }}
                    value={query.area || ''}
                    onChange={event => setQuery({ ...query, area: event.target.value || undefined, page: 1 })}
                >
                    <option value=''>Todas las zonas</option>
                    {zones.map(zone => <option key={zone} value={zone}>Zona {zone}</option>)}
                </select>

                <Tooltip text='Nuevo cliente' backgroundColor='#234352' cursor='pointer'>
                    <Icons type='user' size='20px'
                        onClick={() => setModal({ open: true, data: null, type: 'new-update' })}
                    />
                </Tooltip>

                <Print printRef={pref} color='#234352' size='20px' />
            </section>
        </div>
    );
};

export default DashCustFilter;