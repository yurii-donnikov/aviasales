import React, { useEffect, useMemo, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  getTickets,
  getTicketsError,
  getRate,
  getRateError,
  getCurrency,
  getTransfer,
} from '../../redux/selectors';
import { fetchRateRequest } from '../../redux/actions/rate';
import { fetchTicketsRequest } from '../../redux/actions/tickets';
import style from './style.module.scss';
import Modal from '../../components/modal';
import TicketRequestError from '../../components/content/ticketRequestError';
import { currencyUpdate } from '../../redux/actions/currency';
import { transferUpdate } from '../../redux/actions/transfer';
import SetupTransfer from '../../components/content/setupTransfer';
import SetupCurrencies from '../../components/content/setupCurrencies';
import Ticket from '../../components/content/ticket';
import clsx from 'clsx';

function Tickets() {
  const dispatch = useDispatch();
  const rate = useSelector(getRate);
  const rateError = useSelector(getRateError);
  const tickets = useSelector(getTickets);
  const ticketsError = useSelector(getTicketsError);
  const activeCurrency = useSelector(getCurrency);
  const transfer = useSelector(getTransfer);
  const [viewModal, setViewModal] = useState(false);
  const [viewMenu, setViewMenu] = useState(false);

  useEffect(() => {
    dispatch(fetchTicketsRequest());
    dispatch(fetchRateRequest());
  }, []);

  const filteredTickets = useMemo(() => {
    if (tickets && rate) {
      if (transfer.all) {
        return tickets.map((item) => ({
          ...item,
          displayPrice: item.price * rate[activeCurrency],
        }));
      }
      return tickets
        .filter((item) => transfer[item.stops])
        .map((item) => ({ ...item, displayPrice: item.price * rate[activeCurrency] }));
    }
  }, [tickets, activeCurrency, transfer, rate]);

  const updateTransfer = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.value === 'all') {
      dispatch(transferUpdate({ '0': false, '1': false, '2': false, '3': false, all: true }));
    } else {
      dispatch(transferUpdate({ [event.target.value]: event.target.checked, all: false }));
    }
  };

  const updateCurrency = (currency: string) => {
    dispatch(currencyUpdate(currency));
  };

  const filteredTransfer = [
    { transfer: '0' },
    { transfer: '1' },
    { transfer: '2' },
    { transfer: '3' },
    { transfer: 'all' },
  ];

  const filteredCurrency = [{ currency: 'USD' }, { currency: 'EUR' }, { currency: 'RUB' }];

  return (
    <div className={clsx(style.ticketsWrapper)}>
      {rateError || ticketsError ? (
        <TicketRequestError />
      ) : (
        <>
          <div
            onClick={() => setViewMenu(false)}
            className={clsx(style.currenciesBackground, viewMenu && style.activeMenu)}
          ></div>
          <div className={clsx(style.ticketsWrapper__setups, viewMenu && style.activeMenu)}>
            <div className={clsx(style.currenciesWrapper)}>
              {filteredCurrency.map((item) => {
                return (
                  <SetupCurrencies
                    key={String(Math.random())}
                    item={item}
                    updateCurrency={updateCurrency}
                    activeCurrency={activeCurrency}
                  />
                );
              })}
            </div>
            <div className={clsx(style.transferWrapper)}>
              <p>КОЛИЧЕСТВО ПЕРЕСАДОК</p>
              {filteredTransfer.map((item) => {
                return (
                  <SetupTransfer
                    key={String(Math.random())}
                    item={item}
                    updateTransfer={updateTransfer}
                  />
                );
              })}
            </div>
          </div>
          <div className={clsx(style.ticketsWrapper__ticketList)}>
            <button className={clsx(style.openMenu)} onClick={() => setViewMenu(true)}>
              menu
            </button>
            {filteredTickets?.map((ticket) => {
              return (
                <Ticket
                  key={String(Math.random())}
                  ticket={ticket}
                  activeCurrency={activeCurrency}
                  setViewModal={setViewModal}
                />
              );
            })}
          </div>
          {viewModal && <Modal setViewModal={setViewModal} />}
        </>
      )}
    </div>
  );
}
export default Tickets;
