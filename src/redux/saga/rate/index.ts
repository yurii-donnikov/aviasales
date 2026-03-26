import { call, put, takeEvery } from 'redux-saga/effects';
import { getRate } from '../../../api/rate/';
import { IRate } from '../../../interfaces/';
import { RATE_FETCH_REQUEST } from '../../types';
import { fetchRateSuccess, fetchRateError } from '../../actions/rate';

function* fetchRateWorker() {
  try {
    const data = (yield call(getRate)) as IRate;
    yield put(fetchRateSuccess(data.data));
  } catch (err) {
    yield put(fetchRateError(err));
  }
}

export function* rateWatcher() {
  yield takeEvery(RATE_FETCH_REQUEST, fetchRateWorker);
}
