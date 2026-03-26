export interface ITickets {
  tickets: ITicket[];
}
export interface ITicket {
  origin: string;
  origin_name: string;
  destination: string;
  destination_name: string;
  departure_date: string;
  departure_time: string;
  arrival_date: string;
  arrival_time: string;
  carrier: string;
  stops: number;
  price: number;
  displayPrice?: number;
}
export interface IRate {
  data: {
    USD: number;
    RUB: number;
    EUR: number;
  };
}
export interface IActions {
  type: string;
}
export interface IState {
  TicketsReducer: {
    tickets: ITicket[];
    error: null | Error;
  };
  RateReducer: {
    rate: {
      [key: string]: number;
    };
    error: null | Error;
  };
  CurrencyReducer: string;
  TransferReducer: {
    [key: string]: boolean;
  };
}
export interface ITicketDefoultState {
  tickets: ITickets | null;
  error: null | Error;
}
export interface IRateDefoultState {
  rate: IRate | null;
  error: null | Error;
}
