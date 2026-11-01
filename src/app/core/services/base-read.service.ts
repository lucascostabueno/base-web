import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { isNotBlank } from '@core/utils/string.util';
import { PAGINATION_CONSTANTS } from '@core/constants/pagination.constants';
import { Page } from '@core/models/page.model';

export abstract class BaseReadService<T, ID, FilterDTO, ResponseDTO> {
  protected constructor(
    protected http: HttpClient,
    protected endpoint: string
  ) {}

  findById(id: ID): Observable<ResponseDTO> {
    return this.http.get<ResponseDTO>(`${this.endpoint}/${id}`);
  }

  protected createHttpParams(filter: FilterDTO): HttpParams {
    let params = new HttpParams();

    if (filter) {
      Object.keys(filter).forEach(key => {
        const value = (filter as any)[key];
        if (isNotBlank(value)) {
          params = params.set(key, value);
        }
      });
    }

    return params;
  }

  searchPaged(filter: FilterDTO, pageable: { page?: number; size?: number; sort?: string[] }): Observable<Page<ResponseDTO>> {
    let params = this.createHttpParams(filter);

    if (pageable) {
      Object.entries(pageable).forEach(([key, value]) => {
        if (value != null) {
          if (key === PAGINATION_CONSTANTS.PARAMS.SORT && Array.isArray(value)) {
            value.forEach(s => {
              params = params.append(PAGINATION_CONSTANTS.PARAMS.SORT, s);
            });
          } else {
            params = params.set(key, value as string | number);
          }
        }
      });
    }

    return this.http.get<Page<ResponseDTO>>(this.endpoint, { params });
  }

  searchAll(filter: FilterDTO): Observable<ResponseDTO[]> {
    const params = this.createHttpParams(filter);
    return this.http.get<ResponseDTO[]>(`${this.endpoint}${PAGINATION_CONSTANTS.SUFFIX_ALL}`, { params });
  }
}
