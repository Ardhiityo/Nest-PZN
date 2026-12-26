import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import httpMocks from 'node-mocks-http';
import { UserService } from '../../user/user.service';

describe('UserController', () => {
  let controller: UserController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [UserService]
    }).compile();

    controller = module.get<UserController>(UserController);
  });

  it('should be able say hello', async () => {
    const name = await controller.getName("Budi");

    expect(name).toBe("Hello Budi");
  });

  it('should be can get view', () => {
    const response = httpMocks.createResponse();
    controller.template('Eko', response);

    expect(response._getRenderView()).toBe('index.html');
    expect(response._getRenderData()).toEqual({
      title: 'Template Engine',
      name: 'Eko',
    });
  });
});
