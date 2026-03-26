import { combineReducers } from 'redux';
import { TicketsReducer } from './tickets';
import { RateReducer } from './rate';
import { CurrencyReducer } from './currency';
import { TransferReducer } from './transfer';

export const rootReduces = combineReducers({
  TicketsReducer,
  RateReducer,
  CurrencyReducer,
  TransferReducer,
});
