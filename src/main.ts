import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // bắt đầu  validation toàn cục
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Loại bỏ các thuộc tính không được định nghĩa trong DTO
      forbidNonWhitelisted: true, // Ném lỗi nếu có thuộc tính không được định nghĩa trong DTO
      transform: true, // Tự động chuyển đổi payload thành các kiểu dữ liệu mong muốn
    }),
  );
  app.enableCors();

  // documentBuilder cấu hình swagger
  const config = new DocumentBuilder()
    .setTitle('User Management API')
    .setDescription('User + RBAC API')
    .setVersion('1.0')
    .addBearerAuth() // Thêm xác thực Bearer token
    .build();
  const doc = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, doc);

  await app.listen(process.env.PORT ?? 3008);
}
bootstrap();
