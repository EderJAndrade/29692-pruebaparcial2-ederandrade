import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

import { Usuario } from './usuarios/usuario.entity';
import { ProductoFinanciero } from './productos/producto.entity';
import { Simulacion } from './simulaciones/simulacion.entity';
import { SimulacionItem } from './simulaciones/simulacion-item.entity';

import { UsuariosModule } from './usuarios/usuarios.module';
import { ProductosModule } from './productos/productos.module';
import { SimulacionesModule } from './simulaciones/simulaciones.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      entities: [Usuario, ProductoFinanciero, Simulacion, SimulacionItem],
      synchronize: false,
    }),
    UsuariosModule,
    ProductosModule,
    SimulacionesModule,
  ],
})
export class AppModule {}
