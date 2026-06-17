import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from "typeorm";
import { Atendente } from "../../atendente/entities/atendente.entity";

@Entity()
export class Chamado {
  @PrimaryGeneratedColumn('uuid')
  id: String

  @Column()
  titulo: String

  @Column()
  descricao: String

  @Column()
  estado: String

  @Column()
  prioridade: String

  @ManyToOne(() => Atendente, atendente => atendente.chamados)
  atendente: Atendente

  @CreateDateColumn()
  created_at: Date

  @UpdateDateColumn()
  updated_at: Date
}
