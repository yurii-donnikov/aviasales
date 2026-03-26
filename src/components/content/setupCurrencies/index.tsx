import React from 'react';
import style from '../../../pages/tickets/style.module.scss';
import clsx from 'clsx';

interface ISetupCurrencies {
  item: {
    currency: string;
  };
  updateCurrency: (arg: string) => void;
  activeCurrency: string;
}

function SetupCurrencies({ item, updateCurrency, activeCurrency }: ISetupCurrencies) {
  return (
    <button
      className={clsx(
        style.currenciesWrapper__btn,
        activeCurrency === item.currency && style.active,
      )}
      onClick={() => updateCurrency(item.currency)}
      value={item.currency}
    >
      {item.currency}
    </button>
  );
}
export default SetupCurrencies;
