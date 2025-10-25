import { Controller, Get, UseInterceptors } from '@nestjs/common';
import { AppService } from './app.service';
import { CacheInterceptor, CacheKey } from '@nestjs/cache-manager';

// @UseInterceptors(CacheInterceptor)
@Controller('ctrl2')
export class AppController2 {
  constructor(private readonly appService: AppService) {}

  @CacheKey('key2')
  @Get()
  manualCaching() {
    return this.appService.manualCaching();
  }

  @Get('/foo')
  getDataWithouCaching() {
    return this.appService.getDataWithoutCaching();
  }
}
