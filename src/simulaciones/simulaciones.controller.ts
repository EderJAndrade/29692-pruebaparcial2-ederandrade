import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { SimulacionesService } from './simulaciones.service';
import { SimulacionRequestDTO } from './dto/simulacion-request.dto';

@Controller('simulaciones')
export class SimulacionesController {
  constructor(private service: SimulacionesService) {}

  @Post()
  simular(@Body() dto: SimulacionRequestDTO) {
    return this.service.simular(dto);
  }

  @Get(':usuarioId')
  listar(@Param('usuarioId') usuarioId: string) {
    return this.service.listarPorUsuario(usuarioId);
  }
}
