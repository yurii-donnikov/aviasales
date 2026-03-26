import React from 'react';
import Tickets from '../../pages/tickets';
import { Path } from '../../path';
import { Navigate, Route, Routes } from 'react-router-dom';

function MainRoute() {
  return (
    <Routes>
      <Route path={Path.TICKETS} element={<Tickets />} />
      <Route path='/' element={<Navigate replace to={Path.TICKETS} />} />
    </Routes>
  );
}

export default MainRoute;
