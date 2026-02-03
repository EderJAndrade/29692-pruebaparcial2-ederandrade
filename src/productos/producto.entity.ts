import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity('productos_financieros')
export class ProductoFinanciero {
  @PrimaryColumn({ type: 'char', length: 36 })
  id: string; // UUID

  @Column({ type: 'varchar', length: 140 })
  nombre: string;

  @Column({ type: 'text' })
  descripcion: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  costo: string;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  porcentaje_retorno: string;

  @Column({ type: 'boolean', default: true })
  activo: boolean;
}
