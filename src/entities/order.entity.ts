import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
} from 'typeorm';

@Entity('orders')
export class OrderEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    productId: number;

    @Column()
    productName: string;

    @Column()
    price: number;

    @Column()
    telegramId: string;

    @Column({ default: 'Yangi' })
    status: string;

    @CreateDateColumn()
    createdAt: Date;
}