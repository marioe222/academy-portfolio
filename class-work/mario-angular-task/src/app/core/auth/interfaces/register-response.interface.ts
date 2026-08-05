import { IUser } from '../models/user.model';

export interface RegisterResponse {
  token: string;
  user: IUser;  
}