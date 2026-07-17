import { IUser } from '../models/user.model';

export interface LoginResponse {
  token: string;
  user: IUser;
}