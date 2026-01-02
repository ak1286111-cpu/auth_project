import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); // ⚠ Mobile se access ke liye CORS allow
  await app.listen(3000); }
  
bootstrap();
