import 'reflect-metadata';
import { BadRequestException, Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const secret = process.env.JWT_SECRET ?? '';
  if (process.env.NODE_ENV === 'production' && (secret.length < 32 || secret.startsWith('change-me')))
    throw new Error('Set JWT_SECRET to a long random value before running in production.');

  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  if (process.env.TRUST_PROXY === 'true') app.set('trust proxy', 1);

  app.use(helmet());
  app.enableCors({
    origin: (process.env.CORS_ORIGINS ?? 'http://localhost:5180')
      .split(',')
      .map((o) => o.trim())
      .filter(Boolean),
    exposedHeaders: ['Content-Disposition'],
  });
  app.useBodyParser('json', { limit: '200kb' });
  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      // { message, fields: { email: '...' } } so the website can show errors next to each field.
      exceptionFactory: (errors) =>
        new BadRequestException({
          message: 'Please check the highlighted answers.',
          fields: Object.fromEntries(errors.map((e) => [e.property, Object.values(e.constraints ?? {})[0] ?? 'Invalid value'])),
        }),
    }),
  );

  const swagger = new DocumentBuilder()
    .setTitle('Smart Stack Careers API')
    .setDescription('NestJS + PostgreSQL backend for the Smart Stack Home Care careers website and staff dashboard')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();
  SwaggerModule.setup('docs', app, () => SwaggerModule.createDocument(app, swagger), {
    swaggerOptions: { persistAuthorization: true },
  });

  app.enableShutdownHooks();
  const port = Number(process.env.PORT ?? 4000);
  await app.listen(port);
  Logger.log(`API ready on http://localhost:${port}/api  (docs: http://localhost:${port}/docs)`, 'Bootstrap');
}

await bootstrap();
