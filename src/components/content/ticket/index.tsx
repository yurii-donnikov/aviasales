import React from 'react';
import { ITicket } from '../../../interfaces';
import logo from '../../../assets/images/fly.png';
import style from '../../../pages/tickets/style.module.scss';
import clsx from 'clsx';

interface Iticket {
  ticket: ITicket;
  activeCurrency: string;
  setViewModal: React.Dispatch<React.SetStateAction<boolean>>;
}

function Ticket({ ticket, activeCurrency, setViewModal }: Iticket) {
  return (
    <div className={clsx(style.ticketWrapper)}>
      <div className={clsx(style.ticketWrapper__logo)}>
        <img src={logo} alt='airlines' />
        <div className={clsx(style.buttonBuy)} onClick={() => setViewModal(true)}>
          <p>купить</p>
          <p>
            за: {ticket.displayPrice && Math.round(ticket.displayPrice)} {activeCurrency}
          </p>
        </div>
      </div>
      <div className={clsx(style.ticketWrapper__departure)}>
        <p className={clsx(style.departureTime)}>{ticket.departure_time}</p>
        <p className={clsx(style.departureName)}>
          {ticket.origin} {ticket.origin_name}
        </p>
        <p className={clsx(style.departureDate)}>{ticket.departure_date}</p>
      </div>
      <div className={clsx(style.stopsWrapper)}>
        <p className={clsx(style.stopsWrapper__stops)}>{ticket.stops} пересадка</p>
        <div className={clsx(style.arrow)}></div>
      </div>
      <div className={clsx(style.ticketWrapper__arrival)}>
        <p className={clsx(style.arrivalTime)}>{ticket.arrival_time}</p>
        <p className={clsx(style.arrivalName)}>
          {ticket.destination} {ticket.destination_name}
        </p>
        <p className={clsx(style.arrivalDate)}>{ticket.arrival_date}</p>
      </div>
    </div>
  );
}
export default Ticket;
