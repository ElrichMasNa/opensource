import {BaseResource, BaseResponse} from '../../shared/infrastructure/base-response';

/**
 * Represents the API response structure for a list of categories.
 */
export interface FlightsResponse extends BaseResponse {
  /**
   * The list of categories returned by the API.
   */
  flights: FlightsResource[];
}

/**
 * Represents the API resource/DTO for a category.
 */
export interface FlightsResource extends BaseResource {
  id: number;
  flightNumber: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
}
