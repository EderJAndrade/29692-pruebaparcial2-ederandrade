import { IsEmail, IsNumber, IsString, Min } from 'class-validator';

export class UsuarioDTO {
  @IsString()
  nombre: string;

  @IsEmail()
  email: string;

  @IsNumber()
  @Min(0)
  capital_disponible: number;
}
