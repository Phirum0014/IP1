import { Controller, Get, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post()
  handlePost(@Body() body: any) {
    // You can process the POST body here
    return { message: 'POST received', data: body };
  }
}
