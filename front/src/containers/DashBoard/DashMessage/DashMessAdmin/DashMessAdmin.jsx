import DashMessFilter from "./DashMessFilter.jsx";
import { useState } from "react";
import DmaNoticesSection from './DmaNoticesSection.jsx';
import DmaWhatsApp from './DmaWhatsApp.jsx';

const DashMessAdmin = ({ user }) => {

    const [view, setView] = useState('not');
    const [area, setArea] = useState('');
    const [modal, setModal] = useState({ open: false, data: null, type: null });

    const handleView = nextView => setView(nextView);

    return (
        <div className="flex-col">
            <DashMessFilter view={view} handleView={handleView} setModal={setModal} area={area} setArea={setArea} />
            {view === 'not'
                ? <DmaNoticesSection modal={modal} setModal={setModal} />
                : <DmaWhatsApp area={area} />
            }
        </div>
    );
};

export default DashMessAdmin;
