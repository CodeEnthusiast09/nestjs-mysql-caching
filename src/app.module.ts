/* eslint-disable @typescript-eslint/require-await */

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { typeOrmAsyncConfig } from 'db/data-source';
import configuration from './config/configuration';
import { validate } from 'env.validation';
import { TodosModule } from './todos/todos.module';
import { CacheInterceptor, CacheModule } from '@nestjs/cache-manager';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { AppController2 } from './app.controller2';
import KeyvRedis from '@keyv/redis';
import Keyv from 'keyv';
import { CacheableMemory } from 'cacheable';

@Module({
  imports: [
    TypeOrmModule.forRootAsync(typeOrmAsyncConfig),

    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '.env.local'],
      load: [configuration],
      validate: validate,
    }),

    CacheModule.registerAsync({
      useFactory: async () => ({
        isGlobal: true,
        ttl: 60_000, // milliseconds
        store: new Keyv({
          store: new KeyvRedis('redis://localhost:6379'),
        }),
        // OR if you want Redis fallback to memory:
        // stores: [
        //   new Keyv({
        //     store: new CacheableMemory({ ttl: 60000, lruSize: 5000 }),
        //   }),
        //   new Keyv({
        //     store: new KeyvRedis('redis://localhost:6379'),
        //   }),
        // ],
      }),
    }),

    TodosModule,
  ],

  controllers: [AppController, AppController2],

  providers: [
    AppService,
    {
      provide: APP_INTERCEPTOR,
      useClass: CacheInterceptor,
    },
  ],
})
export class AppModule {}
