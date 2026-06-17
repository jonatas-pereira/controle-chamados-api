import { Entity, Column, PrimaryGeneratedColumn, OneToMany, CreateDateColumn, UpdateDateColumn, Unique } from "typeorm";
import { Chamado } from "../../chamado/entities/chamado.entity";

@Entity()
export class Atendente {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  nome: string

  @Column({unique: true})
  email: string

  @OneToMany(() => Chamado, chamados => chamados.atendente)
  chamados: Chamado[]

  @CreateDateColumn()
  created_at: Date

  @UpdateDateColumn()
  updated_at: Date
}
