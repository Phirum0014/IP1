import {Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ReceiptsService } from './receipts.service';
import { CreateReceiptDto } from './dto/create-receipt.dto';
import { UpdateReceiptDto } from './dto/update-receipt.dto';
import { ApiKeyGuard } from 'src/common/guards/api-key.guards';
import { UseGuards } from '@nestjs/common';


@UseGuards(ApiKeyGuard)
@Controller('receipts')
export class ReceiptsController {
  constructor(private readonly receiptService: ReceiptsService) {}
    @Get()
    findAll(){
      return this.receiptService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string){
      return (this.receiptService as any).findOne?.(id);
    }

    @Post()
    create(@Body() dto: CreateReceiptDto){
      return this.receiptService.create(dto);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() dto: UpdateReceiptDto){
      return this.receiptService.update(id, dto);
    }

    @Delete(':id')
    remove(@Param('id') id: string){
      return this.receiptService.remove(id);
    }

}