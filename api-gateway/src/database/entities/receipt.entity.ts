import { ReceiptsModule } from 'src/receipts/receipts.module';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('reciept')
export class Receipt {
    @PrimaryGeneratedColumn('uuid')
    receiptId: string;

    @Column({type: 'timestamptz', nullable: false})
    issuedAt: Date;

    @Column({type: 'varchar', length: 255, nullable: false})
    name: string;

    @Column({type: 'numeric', precision: 10, scale: 2, nullable: false})
    price: number;
}
