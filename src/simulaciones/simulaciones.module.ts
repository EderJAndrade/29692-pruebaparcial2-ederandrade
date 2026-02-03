import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from '../usuarios/usuario.entity';
import { Simulacion } from './simulacion.entity';
import { SimulacionesController } from './simulaciones.controller';
import { SimulacionesService } from './simulaciones.service';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario, Simulacion])],
  controllers: [SimulacionesController],
  providers: [SimulacionesService],
})
export class SimulacionesModule {}
