import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BaseService } from '@core/services/base.service';
import { UserRequest } from '@modules/setting/user/models/user.request';
import { UserResponse } from '@modules/setting/user/models/user.response';
import { UserFilter } from '@modules/setting/user/models/user.filter';
import { USER_CONSTANTS } from '@modules/setting/user/constants/user.constants';

@Injectable({
  providedIn: 'root'
})
export class UserService extends BaseService<any, string, UserRequest, UserFilter, UserResponse> {

  constructor() {
    super(inject(HttpClient), USER_CONSTANTS.API_URL);
  }
}
