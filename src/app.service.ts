import { Cache, CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { CACHE_KEY } from './constants';

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);
  constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {}

  async manualCaching() {
    const cacheData = await this.cacheManager.get(CACHE_KEY.key);

    if (cacheData) {
      this.logger.log('Cache hit: returning from cache');
      return cacheData;
    }

    this.logger.log('Cache miss: computing cache');

    const data = await this.timeConsumingOperation();

    await this.cacheManager.set(CACHE_KEY.key, data);

    return data;
  }

  getDataWithoutCaching() {
    return this.timeConsumingOperation();
  }

  private async timeConsumingOperation() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([1, 2, 3]);
      }, 3000);
    });
  }
}
