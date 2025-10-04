import { IsBoolean, IsEmail, IsString, Min, MinLength } from 'class-validator';

export class RequestUserDto {
  @IsString()
  @MinLength(2)
  firstName: string;

  @IsString()
  @MinLength(2)
  lastName: string;

  @IsEmail()
  @MinLength(5)
  email: string;

  @IsBoolean()
  isValid: boolean;
}
