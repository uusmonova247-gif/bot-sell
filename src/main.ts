
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.useStaticAssets(join(process.cwd(), 'public'), {
    index: 'index.html',
  });

  app.enableCors({ origin: true });

  const port = process.env.PORT || 3000;

  await app.listen(port, '0.0.0.0');

  console.log('BOTSELL IS RUNNING!');
}
bootstrap();
