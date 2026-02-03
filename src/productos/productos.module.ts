import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductoFinanciero } from './producto.entity';
import { ProductosController } from './productos.controller';
import { ProductosService } from './productos.service';

@Module({
  imports: [TypeOrmModule.forFeature([ProductoFinanciero])],
  controllers: [ProductosController],
  providers: [ProductosService],
})
export class ProductosModule {}
