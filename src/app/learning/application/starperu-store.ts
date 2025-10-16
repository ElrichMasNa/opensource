import { Injectable } from '@angular/core';
import {computed, Signal, signal} from '@angular/core';
import {Flight} from '../domain/model/flights.entity';
import {Passenger} from '../domain/model/passengers.entity';
import {Checkin} from '../domain/model/checkins.entity';
import {LearningApi} from '../infrastructure/learning-api';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';
import {retry} from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class StarperuStore {
private readonly flightsSignal = signal<Flight[]>([]);
private readonly passengersSignal = signal<Passenger[]>([]);
private readonly checkinsSignal = signal<Checkin[]>([]);

readonly flights = this.flightsSignal.asReadonly();
readonly passengers = this.passengersSignal.asReadonly();
readonly checkins = this.checkinsSignal.asReadonly();

private readonly loadingSignal = signal<boolean>(false);
readonly loading = this.loadingSignal.asReadonly();

private readonly errorSignal = signal<string | null>(null);
readonly error = this.errorSignal.asReadonly();

readonly flightCount = computed(() => this.flights().length);
readonly passengerCount = computed(() => this.passengers().length);
readonly checkinCount = computed(() => this.checkins().length);

constructor(private learningApi: LearningApi) {
  this.loadFlights();
  this.loadPassengers();
  this.loadCheckins();
}

/**
 * Retrieves a category by its ID as a signal.
 * @param id - The ID of the category.
 * @returns A Signal containing the Category object or undefined if not found.
 */
getFlightById(id: number | null | undefined): Signal<Flight | undefined> {
  return computed(() => id ? this.flights().find(f => f.id === id) : undefined);
}
getPassengerById(id: number | null | undefined): Signal<Passenger | undefined> {
  return computed(() => id ? this.passengers().find(p => p.id === id) : undefined);
}
getCheckinById(id: number | null | undefined): Signal<Checkin | undefined> {
  return computed(() => id ? this.checkins().find(c => c.id === id) : undefined);
}
/**
 * Adds a new course.
 * @param passenger - The course to add.
 */
addPassenger(passenger: Passenger): void {
  this.loadingSignal.set(true);
  this.errorSignal.set(null);
  this.learningApi.createPassenger(passenger).pipe(retry(2)).subscribe({
    next: createdPassenger => {
      this.passengersSignal.update(passengers => [...passengers, createdPassenger]);
      this.loadingSignal.set(false);
    },
    error: err => {
      this.errorSignal.set(this.formatError(err, 'Failed to create passenger'));
      this.loadingSignal.set(false);
    }
  });
}

/**
 * Updates an existing course.
 * @param updatedCourse - The course to update.
 */
updatedPassenger(updatedPassenger: Passenger): void {
  this.loadingSignal.set(true);
  this.errorSignal.set(null);
  this.learningApi.updatedPassenger(updatedPassenger).pipe(retry(2)).subscribe({
    next: passengers => {
      //this.assignCategoryToCourse(course);
      this.passengersSignal.update(passengers =>
        passengers.map(p => p.id === updatedPassenger.id ? updatedPassenger : p)
      );
      this.loadingSignal.set(false);
    },
    error: err => {
      this.errorSignal.set(this.formatError(err, 'Failed to update passenger'));
      this.loadingSignal.set(false);
    }
  });
}

/**
 * Deletes a course by ID.
 * @param id - The ID of the course to delete.
 */
deletePassenger(id: number): void {
  this.loadingSignal.set(true);
  this.errorSignal.set(null);
  this.learningApi.deletePassenger(id).pipe(retry(2)).subscribe({
    next: () => {
      this.passengersSignal.update(passengers => passengers.filter(p => p.id !== id));
      this.loadingSignal.set(false);
    },
    error: err => {
      this.errorSignal.set(this.formatError(err, 'Failed to delete passenger'));
      this.loadingSignal.set(false);
    }
  });
}

/**
 * Adds a new category.
 * @param flight - The category to add.
 */
addFlights(flight: Flight): void {
  this.loadingSignal.set(true);
  this.errorSignal.set(null);
  this.learningApi.createFlight(flight).pipe(retry(2)).subscribe({
    next: createdFlight => {
      this.flightsSignal.update(flights => [...flights, createdFlight]);
      this.loadingSignal.set(false);
    },
    error: err => {
      this.errorSignal.set(this.formatError(err, 'Failed to create Flight'));
      this.loadingSignal.set(false);
    }
  });
}

addCheckin(checkin: Checkin): void {
  this.loadingSignal.set(true);
  this.errorSignal.set(null);
  this.learningApi.createCheckin(checkin).pipe(retry(2)).subscribe({
    next: createCheckin => {
      this.checkinsSignal.update(checkins => [...checkins, createCheckin]);
      this.loadingSignal.set(false);
    },
    error: err => {
      this.errorSignal.set(this.formatError(err, 'Failed to create checkins'));
      this.loadingSignal.set(false);
    }
  });
}




/**
 * Updates an existing category.
 * @param updatedFlight - The category to update.
 */
updatedFlight(updatedFlight: Flight): void {
  this.loadingSignal.set(true);
  this.errorSignal.set(null);
  this.learningApi.updatedFlight(updatedFlight).pipe(retry(2)).subscribe({
    next: flights => {
      this.flightsSignal.update(flights =>
        flights.map(f => f.id === updatedFlight.id ? updatedFlight : f)
      );
      this.loadingSignal.set(false);
    },
    error: err => {
      this.errorSignal.set(this.formatError(err, 'Failed to update flight'));
      this.loadingSignal.set(false);
    }
  });
}

/**
 * Deletes a category by ID.
 * @param id - The ID of the category to delete.
 */
deleteFlight(id: number): void {
  this.loadingSignal.set(true);
  this.errorSignal.set(null);
  this.learningApi.deleteFlight(id).pipe(retry(2)).subscribe({
    next: () => {
      this.flightsSignal.update(flights => flights.filter(f => f.id !== id));
      this.loadingSignal.set(false);
    },
    error: err => {
      this.errorSignal.set(this.formatError(err, 'Failed to delete flight'));
      this.loadingSignal.set(false);
    }
  });
}


deleteCheckin(id: number): void {
  this.loadingSignal.set(true);
  this.errorSignal.set(null);
  this.learningApi.deleteCheckin(id).pipe(retry(2)).subscribe({
    next: () => {
      this.checkinsSignal.update(checkins => checkins.filter(c => c.id !== id));
      this.loadingSignal.set(false);
    },
    error: err => {
      this.errorSignal.set(this.formatError(err, 'Failed to delete Checkin'));
      this.loadingSignal.set(false);
    }
  });
}

/**
 * Loads all courses from the API.
 */


/**
 * Loads all categories from the API.
 */
private loadFlights(): void {
  this.loadingSignal.set(true);
  this.errorSignal.set(null);
  this.learningApi.getFlights().pipe(takeUntilDestroyed()).subscribe({
    next: flights => {
      this.flightsSignal.set(flights);
      this.loadingSignal.set(false);
    },
    error: err => {
      this.errorSignal.set(this.formatError(err, 'Failed to load flights'));
      this.loadingSignal.set(false);
    }
  });
}

private loadPassengers(): void {
  this.loadingSignal.set(true);
  this.errorSignal.set(null);
  this.learningApi.getPassengers().pipe(takeUntilDestroyed()).subscribe({
    next: passengers => {
      this.passengersSignal.set(passengers);
      this.loadingSignal.set(false);
    },
    error: err => {
      this.errorSignal.set(this.formatError(err, 'Failed to load passengers'));
      this.loadingSignal.set(false);
    }
  });
}

private loadCheckins(): void {
  this.loadingSignal.set(true);
  this.errorSignal.set(null);
  this.learningApi.getCheckins().pipe(takeUntilDestroyed()).subscribe({
    next: checkins => {
      this.checkinsSignal.set(checkins);
      this.loadingSignal.set(false);
    },
    error: err => {
      this.errorSignal.set(this.formatError(err, 'Failed to load checkins'));
      this.loadingSignal.set(false);
    }
  });
}

private assignFlightsToPassengers(): void {
  this.passengersSignal.update(passengers =>
    passengers.map(passenger => this.assignFlightToPassenger(passenger))
  );
}

/**
 * Assigns the corresponding Flight entity to a Passenger entity
 * based on the flightId property.
 * @param passenger - The Passenger entity to enrich.
 * @returns The Passenger entity with its corresponding Flight object.
 */
private assignFlightToPassenger(passenger: Passenger): Passenger {
  const flightId = passenger.flightId ?? 0;
  const flight = flightId ? this.flights().find(f => f.id === flightId) ?? null : null;
  return { ...passenger, flights: flight } as Passenger;
}

/**
 * Formats error messages for user-friendly display.
 * @param error - The error object.
 * @param fallback - The fallback error message.
 * @returns A formatted error message.
 */
private formatError(error: any, fallback: string): string {
  if (error instanceof Error) {
    return error.message.includes('Resource not found')
      ? `${fallback}: Not found`
      : error.message;
  }
  return fallback;
}

updatedCheckin(updatedCheckin: Checkin): void {
  this.loadingSignal.set(true);
  this.errorSignal.set(null);
  this.learningApi.updatedCheckin(updatedCheckin).pipe(retry(2)).subscribe({
    next: checkins => {
      //this.assignCategoryToCourse(course);
      this.checkinsSignal.update(checkins =>
        checkins.map(c => c.id === updatedCheckin.id ? updatedCheckin : c)
      );
      this.loadingSignal.set(false);
    },
    error: err => {
      this.errorSignal.set(this.formatError(err, 'Failed to update checkins'));
      this.loadingSignal.set(false);
    }
  });
}

}
