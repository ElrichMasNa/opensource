import {PassengersResource, PassengersResponse} from './passengers-response';
import {Passenger} from '../domain/model/passengers.entity';
import {BaseAssembler} from '../../shared/infrastructure/base-assembler';

export class PassengersAssembler implements BaseAssembler<Passenger, PassengersResource, PassengersResponse>{
/**
 * Converts a CoursesResponse to an array of Course entities.
 * @param response - The API response containing courses.
 * @returns An array of Course entities.
 */
toEntitiesFromResponse(response: PassengersResponse): Passenger[] {
  console.log(response);
  return response.passengers.map(resource => this.toEntityFromResource(resource as PassengersResource));
}

/**
 * Converts a CourseResource to a Course entity.
 * @param resource - The resource to convert.
 * @returns The converted Course entity.
 */
toEntityFromResource(resource: PassengersResource): Passenger {
  return new Passenger({
    id: resource.id,
    firstName: resource.firstName,
    lastName: resource.lastName,
    email: resource.email,
    phone: resource.phone,
    flightId: resource.flightId,
    bookingId: resource.bookingId,
    status: resource.status
  });
}

/**
 * Converts a Course entity to a CourseResource.
 * @param entity - The entity to convert.
 * @returns The converted CourseResource.
 */
toResourceFromEntity(entity: Passenger): PassengersResource {
  return {
    id: entity.id,
    firstName: entity.firstName,
    lastName: entity.lastName,
    email: entity.email,
    phone: entity.phone,
    status: entity.status
  } as PassengersResource;
}
}
