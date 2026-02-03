import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, JoinColumn } from 'typeorm';
import { Simulacion } from './simulacion.entity';

@Entity('simulacion_items')
export class SimulacionItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'char', length: 36 })
  simulacion_id: string;

  @ManyToOne(() => Simulacion, (s) => s.items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'simulacion_id' })
  simulacion: Simulacion;

  @Column({ type: 'varchar', length: 140 })
  nombre: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precio: string;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  porcentaje_ganancia: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  ganancia_esperada: string;
}
