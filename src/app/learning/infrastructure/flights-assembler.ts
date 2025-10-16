import {BaseAssembler} from '../../shared/infrastructure/base-assembler';
import {Flight} from '../domain/model/flights.entity';
import {FlightsResponse, FlightsResource} from './flights-response';
export class FlightsAssembler implements BaseAssembler<Flight, FlightsResource, FlightsResponse>
{
/**
 * Converts a CategoriesResponse to an array of Category entities.
 * @param response - The API response containing categories.
 * @returns An array of Category entities.
 */
toEntitiesFromResponse(response: FlightsResponse): Flight[] {
  return response.flights.map(resource => this.toEntityFromResource(resource as FlightsResource));
}

/**
 * Converts a CategoryResource to a Category entity.
 * @param resource - The resource to convert.
 * @returns The converted Category entity.
 */
toEntityFromResource(resource: FlightsResource): Flight {
  return new Flight({
    id: resource.id,
    flightNumber: resource.flightNumber,
    origin: resource.origin,
    destination: resource.destination,
    departureTime: resource.departureTime,
    arrivalTime: resource.arrivalTime
  });
}

/**
 * Converts a Category entity to a CategoryResource.
 * @param entity - The entity to convert.
 * @returns The converted CategoryResource.
 */
toResourceFromEntity(entity: Flight): FlightsResource {
  return {
    id: entity.id,
    flightNumber: entity.flightNumber,
    origin: entity.origin,
    destination: entity.destination,
    departureTime: entity.departureTime,
    arrivalTime: entity.arrivalTime
  } as FlightsResource;
}

}
