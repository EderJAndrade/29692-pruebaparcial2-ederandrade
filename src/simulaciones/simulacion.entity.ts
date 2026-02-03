import { Column, Entity, ManyToOne, OneToMany, PrimaryColumn, JoinColumn } from 'typeorm';
import { Usuario } from '../usuarios/usuario.entity';
import { SimulacionItem } from './simulacion-item.entity';

@Entity('simulaciones')
export class Simulacion {
  @PrimaryColumn({ type: 'char', length: 36 })
  id: string; // UUID

  @Column({ type: 'char', length: 36 })
  usuario_id: string;

  @ManyToOne(() => Usuario, (u) => u.simulaciones, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'usuario_id' })
  usuario: Usuario;

  @Column({ type: 'timestamp' })
  fecha_simulacion: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  capital_disponible: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  ganancia_total: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  costo_total: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  capital_restante: string;

  @Column({ type: 'decimal', precision: 6, scale: 2 })
  retorno_total_porcentaje: string;

  @OneToMany(() => SimulacionItem, (it) => it.simulacion, { cascade: true })
  items: SimulacionItem[];
}
