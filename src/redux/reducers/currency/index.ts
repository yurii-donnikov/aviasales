import { CURRENCY_UPDATE } from '../../types';

const defaultState = 'USD';

interface IAction {
  type: string;
  payload: string;
}

export function CurrencyReducer(state = defaultState, action: IAction) {
  switch (action.type) {
    case CURRENCY_UPDATE: {
      return (state = action.payload);
    }
    default: {
      return state;
    }
  }
}
