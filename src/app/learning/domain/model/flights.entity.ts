import {BaseEntity} from '../../../shared/infrastructure/base-entity';
export class Flight implements BaseEntity{
  private _id: number;
  private _flightNumber: string;
  private _origin: string;
  private _destination: string;
  private _departureTime: string;
  private _arrivalTime: string;

  constructor(flight: { id: number;
                          flightNumber: string;
                          origin: string;
                          destination: string;
                          departureTime: string;
                          arrivalTime: string }) {
    this._id = flight.id;
    this._flightNumber = flight.flightNumber;
    this._origin= flight.origin;
    this._destination = flight.destination,
    this._departureTime= flight.departureTime,
    this._arrivalTime= flight.arrivalTime
  }


  get id(): number {
    return this._id;
  }
  set id(value: number) {
    this._id = value;
  }
  get flightNumber(): string {
    return this._flightNumber;
  }
  set flightNumber(value: string) {
    this._flightNumber = value;
  }
  get origin(): string {
    return this._origin;
  }
  set origin(value: string) {
    this._origin = value;
  }
 get destination(): string {
    return this._destination;
  }
  set destination(value: string) {
    this._destination = value;
  }
  get departureTime(): string {
    return this._departureTime;
  }
  set departureTime(value: string) {
    this._departureTime = value;
  }
  get arrivalTime(): string {
       return this._arrivalTime;
  }
  set arrivalTime(value: string) {
       this._arrivalTime = value;
   }
}
