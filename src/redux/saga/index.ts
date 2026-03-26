import { all } from 'redux-saga/effects';
import { ticketsWatcher } from './tickets';
import { rateWatcher } from './rate';

export function* rootSaga() {
  yield all([ticketsWatcher(), rateWatcher()]);
}
