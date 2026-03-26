import { IRate } from '../../interfaces/';

export const getRate = (): Promise<IRate> => {
  return fetch(
    'https://api.currencyapi.com/v2/latest?apikey=ez2uGNXRobJIwhbWLDze1UMVUjhEYdmeKBLKbqOl',
  ).then((response) => response.json());
};
