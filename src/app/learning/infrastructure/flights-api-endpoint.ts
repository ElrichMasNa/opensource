import {BaseApiEndpoint} from '../../shared/infrastructure/base-api-endpoint';
import {Flight} from '../domain/model/flights.entity';
import {FlightsResponse, FlightsResource} from './flights-response';
import {FlightsAssembler} from './flights-assembler';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environments/environment';

export class FlightsApiEndpoint extends BaseApiEndpoint<Flight, FlightsResource, FlightsResponse, FlightsAssembler>
{
/**
 * Creates an instance of CategoriesApiEndpoint.
 * @param http - The HttpClient to be used for making API requests.
 */
constructor(http: HttpClient) {
  super(http, `${environment.platformProviderApiBaseUrl}${environment.platformProviderFlightsEndpointPath}`,
    new FlightsAssembler());
}
}
