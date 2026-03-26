import React from 'react';
import style from '../../modal/style.module.scss';
import clsx from 'clsx';

function ModalSuccess() {
  return (
    <div className={clsx(style.modal__succes)}>
      <h2>Операция успешна</h2>
    </div>
  );
}
export default ModalSuccess;
