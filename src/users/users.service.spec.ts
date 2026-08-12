import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('deve ser definido', () => {
    expect(service).toBeDefined();
  });

  it('deve criar um usuário', () => {
    const user = service.create({ name: 'Fulano', email: 'fulano@teste.com' });

    expect(user).toHaveProperty('id');
    expect(user.name).toBe('Fulano');
    expect(user.email).toBe('fulano@teste.com');
  });

  it('deve listar todos os usuários', () => {
    service.create({ name: 'Fulano', email: 'fulano@teste.com' });
    service.create({ name: 'Ciclano', email: 'ciclano@teste.com' });

    expect(service.findAll()).toHaveLength(2);
  });

  it('deve retornar um usuário pelo id', () => {
    const created = service.create({ name: 'Fulano', email: 'fulano@teste.com' });

    const found = service.findOne(created.id);

    expect(found).toEqual(created);
  });

  it('deve lançar NotFoundException ao buscar id inexistente', () => {
    expect(() => service.findOne('id-invalido')).toThrow(NotFoundException);
  });

  it('deve remover um usuário', () => {
    const created = service.create({ name: 'Fulano', email: 'fulano@teste.com' });

    service.remove(created.id);

    expect(service.findAll()).toHaveLength(0);
  });

  it('deve lançar NotFoundException ao remover id inexistente', () => {
    expect(() => service.remove('id-invalido')).toThrow(NotFoundException);
  });
});
