import { IsString, IsEmail, IsNotEmpty, IsPhoneNumber, MinLength } from 'class-validator';

export class AuthDto {

  @IsString()
  @IsNotEmpty()
  name: string;
  @IsEmail()
  email: string;
  @MinLength(8)
  password: string;
  @IsString()
  phone: string;
}
