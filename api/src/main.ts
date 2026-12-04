import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule, ObserveInstrument } from './app.module';


async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  // Validate incoming request data using DTO rules
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
    }),
  );

  // Allow frontend applications to communicate with the backend
  app.enableCors();

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();