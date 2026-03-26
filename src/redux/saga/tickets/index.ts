import { call, put, takeEvery } from 'redux-saga/effects';
import { getTickets } from '../../../api/tickets/index';
import { ITickets } from '../../../interfaces/index';
import { TICKET_FETCH_REQUEST } from '../../types';
import { fetchTicketsSuccess, fetchTicketsError } from '../../actions/tickets';

function* fetchTicketsWorker() {
  try {
    const data = (yield call(getTickets)) as ITickets;
    yield put(fetchTicketsSuccess(data.tickets));
  } catch (err: unknown) {
    yield put(fetchTicketsError(err));
  }
}

export function* ticketsWatcher() {
  yield takeEvery(TICKET_FETCH_REQUEST, fetchTicketsWorker);
}
