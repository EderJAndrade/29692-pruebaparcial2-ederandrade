import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { Usuario } from '../usuarios/usuario.entity';
import { Simulacion } from './simulacion.entity';
import { SimulacionItem } from './simulacion-item.entity';
import { SimulacionRequestDTO } from './dto/simulacion-request.dto';

type Candidato = { nombre: string; precio: number; porcentaje_ganancia: number; ganancia: number };

@Injectable()
export class SimulacionesService {
  constructor(
    @InjectRepository(Usuario) private usuariosRepo: Repository<Usuario>,
    @InjectRepository(Simulacion) private simRepo: Repository<Simulacion>,
  ) {}

  async simular(dto: SimulacionRequestDTO) {
    const usuario = await this.usuariosRepo.findOne({ where: { id: dto.usuario_id } });
    if (!usuario) throw new NotFoundException('Usuario no encontrado');

    const capital = Number(dto.capital_disponible);

    const candidatos: Candidato[] = dto.productos.map((p) => ({
      nombre: p.nombre,
      precio: p.precio,
      porcentaje_ganancia: p.porcentaje_ganancia,
      ganancia: +(p.precio * (p.porcentaje_ganancia / 100)).toFixed(2),
    }));

    const viables = candidatos.filter((c) => c.precio <= capital);

    if (viables.length === 0) {
      const productoMasBarato = Math.min(...candidatos.map((c) => c.precio));
      const diferencia = +(productoMasBarato - capital).toFixed(2);
      throw new BadRequestException({
        error: 'Fondos insuficientes',
        detalle: `El capital disponible ($${capital.toFixed(2)}) es insuficiente para adquirir cualquier producto de la lista.`,
        capital_disponible: +capital.toFixed(2),
        producto_mas_barato: +productoMasBarato.toFixed(2),
        diferencia_necesaria: diferencia,
        recomendacion: 'Aumente su capital o consulte productos con menor inversión mínima.',
      });
    }

    let mejorGanancia = -1;
    let mejorCosto = 0;
    let mejorSet: Candidato[] = [];

    const n = viables.length;
    const totalMasks = 1 << n;

    for (let mask = 1; mask < totalMasks; mask++) {
      let costo = 0;
      let gan = 0;
      const seleccion: Candidato[] = [];

      for (let i = 0; i < n; i++) {
        if (mask & (1 << i)) {
          costo += viables[i].precio;
          if (costo > capital) break;
          gan += viables[i].ganancia;
          seleccion.push(viables[i]);
        }
      }

      if (costo <= capital) {
        if (gan > mejorGanancia || (gan === mejorGanancia && costo > mejorCosto)) {
          mejorGanancia = gan;
          mejorCosto = costo;
          mejorSet = seleccion;
        }
      }
    }

    const costo_total = +mejorCosto.toFixed(2);
    const ganancia_total = +mejorGanancia.toFixed(2);
    const capital_restante = +(capital - costo_total).toFixed(2);
    const retorno_total_porcentaje =
      costo_total === 0 ? 0 : +((ganancia_total / costo_total) * 100).toFixed(2);

    const simId = uuidv4();
    const sim = new Simulacion();
    sim.id = simId;
    sim.usuario_id = usuario.id;
    sim.fecha_simulacion = new Date();
    sim.capital_disponible = capital.toFixed(2);
    sim.costo_total = costo_total.toFixed(2);
    sim.capital_restante = capital_restante.toFixed(2);
    sim.ganancia_total = ganancia_total.toFixed(2);
    sim.retorno_total_porcentaje = retorno_total_porcentaje.toFixed(2);

    sim.items = mejorSet.map((p) => {
      const it = new SimulacionItem();
      it.simulacion_id = simId;
      it.nombre = p.nombre;
      it.precio = p.precio.toFixed(2);
      it.porcentaje_ganancia = p.porcentaje_ganancia.toFixed(2);
      it.ganancia_esperada = p.ganancia.toFixed(2);
      return it;
    });

    await this.simRepo.save(sim);

    return {
      id: sim.id,
      usuario_id: sim.usuario_id,
      fecha_simulacion: sim.fecha_simulacion.toISOString(),
      capital_disponible: +sim.capital_disponible,
      productos_seleccionados: sim.items.map((i) => ({
        nombre: i.nombre,
        precio: +i.precio,
        porcentaje_ganancia: +i.porcentaje_ganancia,
        ganancia_esperada: +i.ganancia_esperada,
      })),
      costo_total,
      capital_restante,
      ganancia_total,
      retorno_total_porcentaje,
      mensaje:
        ganancia_total <= 0
          ? 'Simulación con ganancias mínimas. Considere aumentar capital para mejores opciones.'
          : 'Simulación exitosa con ganancias óptimas',
    };
  }

  async listarPorUsuario(usuarioId: string) {
    const sims = await this.simRepo.find({
      where: { usuario_id: usuarioId },
      relations: { items: true },
      order: { fecha_simulacion: 'DESC' },
    });

    return sims.map((s) => ({
      id: s.id,
      usuario_id: s.usuario_id,
      fecha_simulacion: s.fecha_simulacion.toISOString(),
      capital_disponible: +s.capital_disponible,
      ganancia_total: +s.ganancia_total,
      cantidad_productos: s.items?.length ?? 0,
      retorno_porcentaje: +s.retorno_total_porcentaje,
    }));
  }
}
