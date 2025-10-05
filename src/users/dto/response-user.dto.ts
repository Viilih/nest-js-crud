import { UserEntity } from '../entities/user.entity';

export class ResponseUserDto {
  id: number;
  firstName: string;
  lastName: string;
  isValid: boolean;
  createdAt: Date;
  email: string;

  constructor(user: UserEntity) {
    this.id = user.id;
    this.firstName = user.firstName;
    this.lastName = user.lastName;
    this.isValid = user.isValid;
    this.createdAt = user.createdAt;
    this.email = user.email;
  }
}
