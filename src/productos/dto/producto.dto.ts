import { IsBoolean, IsNumber, IsString, Min } from 'class-validator';

export class ProductoDTO {
  @IsString()
  nombre: string;

  @IsString()
  descripcion: string;

  @IsNumber()
  @Min(0)
  costo: number;

  @IsNumber()
  porcentaje_retorno: number;

  @IsBoolean()
  activo: boolean;
}
