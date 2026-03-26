import React from 'react';
import { useSelector } from 'react-redux';
import { getTransfer } from '../../../redux/selectors';
import style from '../../../pages/tickets/style.module.scss';
import clsx from 'clsx';

interface ISetupTransfer {
  item: {
    transfer: string;
  };
  updateTransfer: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

function SetupTransfer({ item, updateTransfer }: ISetupTransfer) {
  const transfer = useSelector(getTransfer);
  return (
    <label className={clsx(style.transferWrapper__label)}>
      <input
        className={clsx(style.checkbox)}
        type='checkbox'
        onChange={updateTransfer}
        value={item.transfer}
        checked={transfer[item.transfer]}
      />
      {item.transfer} пересадка
    </label>
  );
}
export default SetupTransfer;
