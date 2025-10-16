import {Flight} from './flights.entity';
import {Passenger} from './passengers.entity';

export class Checkin {
  private _id: number;
  private _flightId: number;
  private _passengerId: number;
  private _seatNumber: string;
  private _checkinTime: string;
  private _flight: Flight | null;
  private _passenger: Passenger | null;
 /**
   * Creates a new instance of the Checkin class.
   * @param checkin - Object with check-in information.
   * @param checkin.id - The unique identifier for the check-in.
   * @param checkin.flightId - The ID of the flight associated with the check-in.
   * @param checkin.passengerId - The ID of the passenger associated with the check-in.
   * @param checkin.seatNumber - The seat number assigned to the passenger.
   * @param checkin.checkinTime - The timestamp of when the check-in occurred.
   * @param checkin.flight - (Optional) The Flight entity related to this check-in.
   * @param checkin.passenger - (Optional) The Passenger entity related to this check-in.
   */
   constructor(checkin: {
       id: number;
       flightId: number;
       passengerId: number;
       seatNumber: string;
       checkinTime: string;
       flight?: Flight | null;
       passenger?: Passenger | null;
     }) {
       this._id = checkin.id;
       this._flightId = checkin.flightId;
       this._passengerId = checkin.passengerId;
       this._seatNumber = checkin.seatNumber;
       this._checkinTime = checkin.checkinTime;
       this._flight = checkin.flight ?? null;
       this._passenger = checkin.passenger ?? null;
     }

     get id(): number {
       return this._id;
     }
     set id(value: number) {
        this._id = value;
     }

     get flightId(): number {
       return this._flightId;
     }

     set flightId(value: number) {
       this._flightId = value;
     }

     get passengerId(): number {
       return this._passengerId;
     }

     set passengerId(value: number) {
       this._passengerId = value;
     }

     get seatNumber(): string {
       return this._seatNumber;
     }

     set seatNumber(value: string) {
       this._seatNumber = value;
     }

     get checkinTime(): string {
       return this._checkinTime;
     }

     set checkinTime(value: string) {
       this._checkinTime = value;
     }

     /** The flight associated with this check-in. */
     get flight(): Flight | null {
       return this._flight;
     }

     set flight(value: Flight | null) {
       this._flight = value;
     }

     /** The passenger associated with this check-in. */
     get passenger(): Passenger | null {
       return this._passenger;
     }

     set passenger(value: Passenger | null) {
       this._passenger = value;
     }
}
