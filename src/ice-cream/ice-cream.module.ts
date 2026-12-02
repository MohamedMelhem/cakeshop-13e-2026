import { Module } from '@nestjs/common';
import { IceCreamService } from './ice-cream.service.js';
import { IceCreamController } from './ice-cream.controller.js';

@Module({
  controllers: [IceCreamController],
  providers: [IceCreamService],
})
export class IceCreamModule {}
