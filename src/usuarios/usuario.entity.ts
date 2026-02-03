import { Column, Entity, OneToMany, PrimaryColumn } from 'typeorm';
import { Simulacion } from '../simulaciones/simulacion.entity';

@Entity('usuarios')
export class Usuario {
  @PrimaryColumn({ type: 'char', length: 36 })
  id: string; // UUID

  @Column({ type: 'varchar', length: 120 })
  nombre: string;

  @Column({ type: 'varchar', length: 160, unique: true })
  email: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  capital_disponible: string;

  @OneToMany(() => Simulacion, (s) => s.usuario)
  simulaciones: Simulacion[];
}
