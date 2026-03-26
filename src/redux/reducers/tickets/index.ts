import { TICKET_FETCH_SUCCESS, TICKET_FETCH_ERROR } from '../../types';
import { ITicketDefoultState, ITicket } from '../../../interfaces';

const defaultState: ITicketDefoultState = {
  tickets: null,
  error: null,
};
interface IAction {
  type: string;
  payload?: ITicket[] | unknown;
}

export function TicketsReducer(state = defaultState, action: IAction) {
  switch (action.type) {
    case TICKET_FETCH_SUCCESS: {
      return {
        ...state,
        tickets: action.payload,
        error: null,
      };
    }
    case TICKET_FETCH_ERROR: {
      return {
        ...state,
        tickets: null,
        error: action.payload,
      };
    }
    default: {
      return state;
    }
  }
}
