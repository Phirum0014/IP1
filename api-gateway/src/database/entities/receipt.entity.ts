import { Column, PrimaryGeneratedColumn } from 'typeorm';


export abstract class ReceiptEntity {
    @PrimaryGeneratedColumn('uuid')
    receiptId: string;

    @Column({type: 'timestamptz', nullable: false})
    issuedAt: Date;

    @Column({type: 'varchar', length: 255, nullable: false})
    name: string;

    @Column({type: 'numeric', precision: 10, scale: 2, nullable: false})
    price: number;
}
