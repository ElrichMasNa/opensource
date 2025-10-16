import {BaseResource, BaseResponse} from '../../shared/infrastructure/base-response';

export interface CheckinsResponse extends BaseResponse {
  /**
   * Array of course resources included in the response.
   */
  checkins: CheckinsResource[];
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
export interface CheckinsResource extends BaseResource {

  id: number;
  flightId: number;
  passengerId: number;
  seatNumber: string;
  checkinTime: string;

}
