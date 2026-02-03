import { Controller, Get } from '@nestjs/common';
import { ProductosService } from './productos.service';

@Controller('productos')
export class ProductosController {
  constructor(private service: ProductosService) {}

  @Get()
  getActivos() {
    return this.service.findActivos();
  }
}
