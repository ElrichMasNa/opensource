import {BaseResource, BaseResponse} from '../../shared/infrastructure/base-response';

export interface PassengersResponse extends BaseResponse {
  /**
   * Array of course resources included in the response.
   */
  passengers: PassengersResource[];
}

/**
 * Represents a single course resource returned from the API.
 *
 * @remarks
 * This interface extends {@link BaseResource} and includes the core properties of a course.
 *
 * @property id - Unique identifier for the course.
 * @property title - Title of the course.
 * @property description - Description of the course.
 */
export interface PassengersResource extends BaseResource {

  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: number;
  flightId: number;
  bookingId: string;
  status: string;
}
