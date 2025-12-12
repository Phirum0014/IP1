import { Module } from '@nestjs/common';
import { ReceiptsController } from './receipts.controller';
import { ReceiptsService } from './receipts.service';
import { TypeOrmModule } from '@nestjs/typeorm';
@Module({
    imports: [TypeOrmModule.forFeature([])],
    providers: [ReceiptsService],
    controllers: [ReceiptsController],
})
export class ReceiptsModule {}