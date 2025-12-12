import { Controller, Get } from '@nestjs/common';

@Controller('receipts')
export class ReceiptsController {
    @Get()
    getAllReceipts(){
            return "Get receipts";
        }
}