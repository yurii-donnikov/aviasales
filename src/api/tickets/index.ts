import { ITickets } from '../../interfaces/index';

export const getTickets = (): Promise<ITickets> => {
  return fetch('/tickets.json').then((response) => response.json());
};
