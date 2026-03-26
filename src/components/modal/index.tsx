import { useState } from 'react';
import ReactDOM from 'react-dom';
import style from './style.module.scss';
import ModalForm from '../content/modalForm';
import ModalSuccess from '../content/modalSuccess';

interface IModal {
  setViewModal: React.Dispatch<React.SetStateAction<boolean>>;
}

const root = document.getElementById('react-modals');

function Modal({ setViewModal }: IModal) {
  const [activeMainWindow, setActiveMainWindow] = useState(true);

  const closedModal = () => {
    setTimeout(() => {
      setViewModal(false);
    }, 1000);
  };

  return root
    ? ReactDOM.createPortal(
        <div className={style.modal__wrapper}>
          <div onClick={() => setViewModal(false)} className={style.modal__back}></div>
          {activeMainWindow ? (
            <ModalForm setActiveMainWindow={setActiveMainWindow} closedModal={closedModal} />
          ) : (
            <ModalSuccess />
          )}
        </div>,
        root,
      )
    : null;
}

export default Modal;
