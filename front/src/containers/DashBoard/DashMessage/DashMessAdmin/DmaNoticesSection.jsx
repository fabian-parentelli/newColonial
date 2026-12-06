import { Modal } from 'fara-comp-react';
import { useEffect, useRef, useState } from 'react';
import DmaNoticeModal from './modals/DmaNotices.jsx';
import DmaNoticesTable from './comps/DmaNoticesTable.jsx';
import { useAlertContext } from '@/context/AlertContext.jsx';
import { getNoticesApi } from '@/helpers/notice/getNotices.api.js';

const DmaNoticesSection = ({ modal, setModal }) => {
    const pref = useRef();
    const { showAlert } = useAlertContext();
    const [notices, setNotices] = useState({ docs: [] });

    useEffect(() => {
        const fetchData = async () => {
            const response = await getNoticesApi({});
            if (response.status === 'success') setNotices(response.result);
            else showAlert(response.error, 'error');
        };
        fetchData();
    }, []);

    return (
        <>
            <DmaNoticesTable notices={notices?.docs} setModal={setModal} pref={pref} />
            <Modal open={modal.open} onClose={() => null}>
                {modal.type === 'not' &&
                    <DmaNoticeModal data={modal.data} setNotices={setNotices} setModal={setModal} />
                }
            </Modal>
        </>
    );
};

export default DmaNoticesSection;
