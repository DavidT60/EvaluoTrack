import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
    // ✅ Enable CORS
  app.enableCors({
      origin: '*', // frontend URL (Vite example)
      credentials: true,
    });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
