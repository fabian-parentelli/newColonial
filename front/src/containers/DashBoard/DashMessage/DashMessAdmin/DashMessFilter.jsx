import { Tooltip, Icons, Print } from 'fara-comp-react';

const DashMessFilter = ({ view, handleView, setModal, area, setArea }) => {

    return (
        <div className="bgdash flex-between">

            <section className="flex-line">
                <p className="cur-pointer" style={{ color: view === 'not' ? 'var(--colorB)' : 'gray', fontWeight: '600' }} onClick={() => handleView('not')}>Comunicados</p>
                <p className="cur-pointer" style={{ color: view === 'whatsapp' ? 'var(--colorB)' : 'gray', fontWeight: '600' }} onClick={() => handleView('whatsapp')}>WhatsApp</p>
            </section>

            <section className='flex-line'>
                {view === 'not' &&
                    <Tooltip text='Nuevo comunicado'
                        backgroundColor='var(--colorB)' cursor='pointer'
                    >
                        <Icons type='event' color={'var(--colorB)'} size='23px'
                            onClick={() => setModal({ open: true, data: null, type: 'not' })}
                        />
                    </Tooltip>
                }

                {view === 'whatsapp' &&
                    <select
                        style={{ maxWidth: '150px' }}
                        value={area}
                        onChange={event => setArea(event.target.value)}
                    >
                        <option value=''>Todas las zonas</option>
                        {['1', '2', '3', '4', '5', '6', '7', '8'].map(zone => (
                            <option key={zone} value={zone}>Zona {zone}</option>
                        ))}
                    </select>
                }

                <Print size='23px' color='var(--colorB)' />
            </section>
        </div>
    );
};

export default DashMessFilter;
