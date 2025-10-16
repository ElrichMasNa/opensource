import { Injectable } from '@angular/core';
import {BaseApi} from '../../shared/infrastructure/base-api';
import {Flight} from '../domain/model/flights.entity';
import {Passenger} from '../domain/model/passengers.entity';
import {Checkin} from '../domain/model/checkins.entity';
import {HttpClient} from '@angular/common/http';
import {FlightsApiEndpoint} from './flights-api-endpoint';
import {PassengerApiEndpoint} from './passenger-api-endpoint';
import {CheckinsApiEndpoint} from './checkins-api-endpoint';
import {Observable} from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class LearningApi extends BaseApi {
private readonly flightsEndpoint:     FlightsApiEndpoint;
private readonly passengersEndpoint:  PassengerApiEndpoint;
private readonly checkinsEndpoint:  CheckinsApiEndpoint;

constructor(http: HttpClient) {
  super();
  this.flightsEndpoint =    new FlightsApiEndpoint(http);
  this.passengersEndpoint = new PassengerApiEndpoint(http);
  this.checkinsEndpoint = new CheckinsApiEndpoint(http);
}

/**
 * Retrieves all courses from the API.
 * @returns An Observable for an array of Course objects.
 */
getFlights(): Observable<Flight[]> {
  return this.flightsEndpoint.getAll();
}

/**
 * Retrieves a single course by ID.
 * @param id - The ID of the course.
 * @returns An Observable of the Course object.
 */
getFlight(id: number): Observable<Flight> {
  return this.flightsEndpoint.getById(id);
}

/**
 * Creates a new course.
 * @param course - The course to create.
 * @returns An Observable of the created Course object.
 */
createFlight(flight: Flight): Observable<Flight> {
  return this.flightsEndpoint.create(flight);
}

/**
 * Updates an existing course.
 * @param course - The course to update.
 * @returns An Observable of the updated Course object.
 */
updatedFlight(flight: Flight): Observable<Flight> {
  return this.flightsEndpoint.update(flight, flight.id);
}

/**
 * Deletes a course by ID.
 * @param id - The ID of the course to delete.
 * @returns An Observable of void.
 */
deleteFlight(id: number): Observable<void> {
  return this.flightsEndpoint.delete(id);
}

/**
 * Retrieves all categories from the API.
 * @returns An Observable for an array of Category objects.
 */
getPassengers(): Observable<Passenger[]> {
  return this.passengersEndpoint.getAll();
}

/**
 * Retrieves a single category by ID.
 * @param id - The ID of the category.
 * @returns An Observable of the Category object.
 */
getPassenger(id: number): Observable<Passenger> {
  return this.passengersEndpoint.getById(id);
}

/**
 * Creates a new category.
 * @param passenger - The category to create.
 * @returns An Observable of the created Category object.
 */
createPassenger(passenger: Passenger): Observable<Passenger> {
  return this.passengersEndpoint.create(passenger);
}

/**
 * Updates an existing category.
 * @param passenger - The category to update.
 * @returns An Observable of the updated Category object.
 */
updatedPassenger(passenger: Passenger): Observable<Passenger> {
  return this.passengersEndpoint.update(passenger, passenger.id);
}

/**
 * Deletes a category by ID.
 * @param id - The ID of the category to delete.
 * @returns An Observable of void.
 */
deletePassenger(id: number): Observable<void> {
  return this.passengersEndpoint.delete(id);
}




getCheckins(): Observable<Checkin[]> {
  return this.checkinsEndpoint.getAll();
}

/**
 * Retrieves a single category by ID.
 * @param id - The ID of the category.
 * @returns An Observable of the Category object.
 */
getCheckin(id: number): Observable<Checkin> {
  return this.checkinsEndpoint.getById(id);
}

/**
 * Creates a new category.
 * @param checkin- The category to create.
 * @returns An Observable of the created Category object.
 */
createCheckin(checkin: Checkin): Observable<Checkin> {
  return this.checkinsEndpoint.create(checkin);
}

/**
 * Updates an existing category.
 * @param category - The category to update.
 * @returns An Observable of the updated Category object.
 */
updatedCheckin(checkin: Checkin): Observable<Checkin> {
  return this.checkinsEndpoint.update(checkin, checkin.id);
}

/**
 * Deletes a category by ID.
 * @param id - The ID of the category to delete.
 * @returns An Observable of void.
 */
deleteCheckin(id: number): Observable<void> {
  return this.checkinsEndpoint.delete(id);
}
}
