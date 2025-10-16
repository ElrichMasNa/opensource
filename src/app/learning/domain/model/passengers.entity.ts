import {Flight} from './flights.entity';

export class Passenger {
  private _id: number;
  private _firstName: string;
  private _lastName: string;
  private _email: string;
  private _phone: number;
  private _flightId: number;
  private _bookingId: string;
  private _status: string;
  private _flights: Flight | null;

    /**
     * Creates a new instance of the Course class.
     *
     * @param passenger - An object containing optional properties to initialize the course.
     * @param passenger.id - The unique identifier for the course.
     * @param passenger.firstName - The title of the course.
     * @param passenger.lastName - The description of the course.
     * @param passenger.email - The identifier of the category associated with the course.
       @param passenger.phone
       @param passenger.flightId
       @param passenger.bookingId
       @param passenger.status
     * @param passenger.flights - (Optional) The category associated with the course.
     */
  constructor(passenger: { id: number;
                          firstName: string;
                          lastName: string;
                          email: string;
                          phone: number;
                          flightId: number;
                          bookingId: string;
                          status: string; flights?: Flight | null }) {
      this._id = passenger.id;
      this._firstName = passenger.firstName;
      this._lastName = passenger.lastName;
      this._email = passenger.email;
      this._phone = passenger.phone;
      this._flightId = passenger.flightId;
      this._bookingId = passenger.bookingId;
      this._status = passenger.status;
      this._flights = passenger.flights ?? null;
   }

  get id(): number {
      return this._id;
  }
  set id(value: number) {
      this._id = value;
  }
  get firstName(): string {
      return this._firstName;
  }
  set firstName(value: string) {
      this._firstName = value;
  }
  get lastName(): string {
      return this._lastName;
  }
  set lastName(value: string) {
      this._lastName = value;
  }
  get email(): string {
      return this._email;
  }
  set email(value: string) {
      this._email = value;
  }
  get phone(): number {
      return this._phone;
  }
  set phone(value: number) {
      this._phone = value;
  }
  get flightId(): number {
      return this._flightId;
  }
  set flightId(value: number) {
      this._flightId = value;
  }
  get bookingId(): string {
      return this._bookingId;
  }
  set bookingId(value: string) {
      this._bookingId = value;
  }
  get status(): string {
         return this._status;
  }
  set status(value: string) {
         this._status = value;
  }
  /**
   * The category associated with the course.
   * @remarks
   * This is an object reference to the {@link Category} entity. It may be null if not set.
   */
  get flights(): Flight | null {
      return this._flights;
  }

  /**
   * Sets the category associated with the course.
   *
   * @param value - The {@link Category} to associate with the course.
   */
  set flights(value: Flight | null) {
      this._flights = value;
  }


}
