import * as type from '../../types/';

interface IAction {
  type: string;
  payload: { [key: string]: boolean };
}

export const transferUpdate = (transfer: { [key: string]: boolean }): IAction => ({
  type: type.TRANSFER_UPDATE,
  payload: transfer,
});
