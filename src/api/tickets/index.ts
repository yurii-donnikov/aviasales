import { ITickets } from '../../interfaces/index';

export const getTickets = (): Promise<ITickets> => {
  return fetch(
    'https://raw.githubusercontent.com/BrowningForce/aviasales-react/master/tickets.json',
  ).then((response) => response.json());
};
