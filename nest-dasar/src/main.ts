import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module';
import cookieParser from 'cookie-parser';
import { NestExpressApplication } from '@nestjs/platform-express';
import mustacheExpress from 'mustache-express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    instrument: ObserveInstrument,
  });
  app.engine('html', mustacheExpress());
  app.set('view engine', 'html');
  app.set('views', __dirname + '/../views');
  app.use(cookieParser('MY SECRET'));
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
