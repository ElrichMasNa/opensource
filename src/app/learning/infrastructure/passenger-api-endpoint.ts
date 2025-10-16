import {BaseApiEndpoint} from '../../shared/infrastructure/base-api-endpoint';
import {Passenger} from '../domain/model/passengers.entity';
import {PassengersResource, PassengersResponse} from './passengers-response';
import {PassengersAssembler} from './passengers-assembler';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environments/environment';
export class PassengerApiEndpoint extends BaseApiEndpoint<Passenger, PassengersResource, PassengersResponse, PassengersAssembler>{
/**
 * Creates an instance of CoursesApiEndpoint.
 * @param http - The HttpClient to be used for making API requests.
 */
constructor(http: HttpClient) {
  super(http, `${environment.platformProviderApiBaseUrl}${environment.platformProviderPassengersEndpointPath}`,
    new PassengersAssembler());
}
}
