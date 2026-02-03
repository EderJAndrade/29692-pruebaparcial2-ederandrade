import { Test, TestingModule } from '@nestjs/testing';
import { SimulacionesController } from './simulaciones.controller';

describe('SimulacionesController', () => {
  let controller: SimulacionesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SimulacionesController],
    }).compile();

    controller = module.get<SimulacionesController>(SimulacionesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
