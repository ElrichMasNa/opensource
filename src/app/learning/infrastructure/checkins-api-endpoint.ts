import {BaseApiEndpoint} from '../../shared/infrastructure/base-api-endpoint';
import {Checkin} from '../domain/model/checkins.entity';
import {CheckinsResponse, CheckinsResource} from './checkins-response';
import {CheckinsAssembler} from './checkins-assembler';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environments/environment';
export class CheckinsApiEndpoint extends BaseApiEndpoint<Checkin, CheckinsResource, CheckinsResponse, CheckinsAssembler>
{
  /**
   * Creates an instance of CategoriesApiEndpoint.
   * @param http - The HttpClient to be used for making API requests.
   */
  constructor(http: HttpClient) {
    super(http, `${environment.platformProviderApiBaseUrl}${environment.platformProviderCheckinsEndpointPath}`,
      new CheckinsAssembler());
  }
}

