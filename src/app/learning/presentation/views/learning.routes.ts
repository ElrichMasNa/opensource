import {Routes} from '@angular/router';

const flightList = () => import('./flight-list/flight-list').then(m => m.FlightList);
const flightForm = () => import('./flight-form/flight-form').then(m => m.FlightForm);
const passengerList = () => import('./passenger-list/passenger-list').then(m => m.PassengerList);
const passengerForm = () => import('./passenger-form/passenger-form').then(m => m.PassengerForm);
const checkinList = () => import('./checkin-list/checkin-list').then(m => m.CheckinList);
const checkinForm = () => import('./checkin-form/checkin-form').then(m => m.CheckinForm);

export const learningRoutes: Routes = [
  { path: 'flights',              loadComponent: flightList },
  { path: 'flights/new',          loadComponent: flightForm },
  { path: 'flights/edit/:id',     loadComponent: flightForm },
  { path: 'passengers',           loadComponent: passengerList },
  { path: 'passengers/new',       loadComponent: passengerForm },
  { path: 'passengers/edit/:id',  loadComponent: passengerForm },
  { path: 'checkins',           loadComponent: checkinList },
  { path: 'checkins/new',       loadComponent: checkinForm },
  { path: 'checkins/edit/:id',  loadComponent: checkinForm }
];
