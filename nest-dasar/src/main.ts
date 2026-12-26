import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module';
import cookieParser from 'cookie-parser';
import { NestExpressApplication } from '@nestjs/platform-express';
import mustacheExpress from 'mustache-express';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    instrument: ObserveInstrument,
  });
  app.engine('html', mustacheExpress());
  app.set('view engine', 'html');
  app.set('views', __dirname + '/../views');
  app.use(cookieParser('MY SECRET'));

  const configService = app.get(ConfigService);
  await app.listen(configService.get('APP_PORT') || 3000);
}
void bootstrap();
