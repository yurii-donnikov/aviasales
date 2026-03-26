import * as type from '../../types';

interface IAction {
  type: string;
  payload: string;
}

export const currencyUpdate = (currency: string): IAction => ({
  type: type.CURRENCY_UPDATE,
  payload: currency,
});
