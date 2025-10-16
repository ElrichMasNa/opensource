import {CheckinsResource, CheckinsResponse} from './checkins-response';
import {Checkin} from '../domain/model/checkins.entity';
import {BaseAssembler} from '../../shared/infrastructure/base-assembler';
export class CheckinsAssembler implements BaseAssembler<Checkin, CheckinsResource, CheckinsResponse>{
/**
 * Converts a CoursesResponse to an array of Course entities.
 * @param response - The API response containing courses.
 * @returns An array of Course entities.
 */
toEntitiesFromResponse(response: CheckinsResponse): Checkin[] {
  console.log(response);
  return response.checkins.map(resource => this.toEntityFromResource(resource as CheckinsResource));
}

/**
 * Converts a CourseResource to a Course entity.
 * @param resource - The resource to convert.
 * @returns The converted Course entity.
 */
toEntityFromResource(resource: CheckinsResource): Checkin {
  return new Checkin({
    id: resource.id,
    flightId: resource.flightId,
    passengerId: resource.passengerId,
    seatNumber: resource.seatNumber,
    checkinTime: resource.checkinTime
  });
}

/**
 * Converts a Course entity to a CourseResource.
 * @param entity - The entity to convert.
 * @returns The converted CourseResource.
 */
toResourceFromEntity(entity: Checkin): CheckinsResource {
  return {
    id: entity.id,
    seatNumber: entity.seatNumber,
    checkinTime: entity.checkinTime
  } as CheckinsResource;
}

}
