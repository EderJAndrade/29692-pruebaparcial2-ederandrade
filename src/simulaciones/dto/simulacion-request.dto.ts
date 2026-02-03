import { Type } from 'class-transformer';
import { IsArray, IsNumber, IsString, Min, ValidateNested } from 'class-validator';

class ProductoCandidatoDTO {
  @IsString()
  nombre: string;

  @IsNumber()
  @Min(0)
  precio: number;

  @IsNumber()
  porcentaje_ganancia: number;
}

export class SimulacionRequestDTO {
  @IsString()
  usuario_id: string;

  @IsNumber()
  @Min(0)
  capital_disponible: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductoCandidatoDTO)
  productos: ProductoCandidatoDTO[];
}
