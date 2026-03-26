import { TRANSFER_UPDATE } from '../../types';

const defaultState = {
  all: true,
  0: false,
  1: false,
  2: false,
  3: false,
};

interface IAction {
  type: string;
  payload: { [key: string]: boolean };
}

export function TransferReducer(state = defaultState, action: IAction) {
  switch (action.type) {
    case TRANSFER_UPDATE: {
      return {
        ...state,
        ...action.payload,
      };
    }
    default: {
      return state;
    }
  }
}
