import { Test, TestingModule } from '@nestjs/testing';
import { SimulacionesService } from './simulaciones.service';

describe('SimulacionesService', () => {
  let service: SimulacionesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SimulacionesService],
    }).compile();

    service = module.get<SimulacionesService>(SimulacionesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
