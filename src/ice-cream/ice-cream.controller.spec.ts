import { Test, TestingModule } from '@nestjs/testing';
import { IceCreamController } from './ice-cream.controller.js';
import { IceCreamService } from './ice-cream.service.js';

describe('IceCreamController', () => {
  let controller: IceCreamController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IceCreamController],
      providers: [IceCreamService],
    }).compile();

    controller = module.get<IceCreamController>(IceCreamController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
