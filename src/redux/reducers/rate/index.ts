import { RATE_FETCH_SUCCESS, RATE_FETCH_ERROR } from '../../types';
import { IRateDefoultState } from '../../../interfaces';

const defaultState: IRateDefoultState = {
  rate: null,
  error: null,
};
interface IAction {
  type: string;
  payload?: { [key: string]: number } | unknown;
}

export function RateReducer(state = defaultState, action: IAction) {
  switch (action.type) {
    case RATE_FETCH_SUCCESS: {
      return {
        ...state,
        rate: action.payload,
        error: null,
      };
    }
    case RATE_FETCH_ERROR: {
      return {
        ...state,
        rate: null,
        error: action.payload,
      };
    }
    default: {
      return state;
    }
  }
}
