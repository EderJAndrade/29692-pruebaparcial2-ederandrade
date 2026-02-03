import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductoFinanciero } from './producto.entity';

@Injectable()
export class ProductosService {
  constructor(@InjectRepository(ProductoFinanciero) private repo: Repository<ProductoFinanciero>) {}

  findActivos() {
    return this.repo.find({ where: { activo: true } });
  }
}
