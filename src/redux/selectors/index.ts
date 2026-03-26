import { IState } from '../../interfaces';

export const getRate = (state: IState) => state.RateReducer.rate;
export const getRateError = (state: IState) => state.RateReducer.error;

export const getTickets = (state: IState) => state.TicketsReducer.tickets;
export const getTicketsError = (state: IState) => state.TicketsReducer.error;

export const getCurrency = (state: IState) => state.CurrencyReducer;

export const getTransfer = (state: IState) => state.TransferReducer;
