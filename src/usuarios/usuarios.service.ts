import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Usuario } from './usuario.entity';
import { UsuarioDTO } from './dto/usuario.dto';

@Injectable()
export class UsuariosService {
  constructor(@InjectRepository(Usuario) private repo: Repository<Usuario>) {}

  findAll() {
    return this.repo.find();
  }

  async findById(id: string) {
    const u = await this.repo.findOne({ where: { id } });
    if (!u) throw new NotFoundException('Usuario no encontrado');
    return u;
  }

  async create(dto: UsuarioDTO) {
    const u = this.repo.create({
      id: uuidv4(),
      nombre: dto.nombre,
      email: dto.email,
      capital_disponible: dto.capital_disponible.toFixed(2),
    });
    return this.repo.save(u);
  }
}
