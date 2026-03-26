import * as type from '../../types/';
import { IActions, ITicket } from '../../../interfaces/';

interface IAction {
  type: string;
  payload?: ITicket | unknown;
}

export const fetchTicketsRequest = (): IActions => ({
  type: type.TICKET_FETCH_REQUEST,
});

export const fetchTicketsSuccess = (data: ITicket[]): IAction => ({
  type: type.TICKET_FETCH_SUCCESS,
  payload: data,
});

export const fetchTicketsError = (data: unknown): IAction => ({
  type: type.TICKET_FETCH_ERROR,
  payload: data,
});
