import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseReadService } from './base-read.service';

export abstract class BaseService<T, ID, RequestDTO, FilterDTO, ResponseDTO>
  extends BaseReadService<T, ID, FilterDTO, ResponseDTO> {

  protected constructor(
    protected override http: HttpClient,
    protected override endpoint: string
  ) {
    super(http, endpoint);
  }

  create(request: RequestDTO): Observable<ResponseDTO> {
    return this.http.post<ResponseDTO>(this.endpoint, request);
  }

  update(id: ID, request: RequestDTO): Observable<ResponseDTO> {
    return this.http.put<ResponseDTO>(`${this.endpoint}/${id}`, request);
  }

  delete(id: ID): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`);
  }
}
