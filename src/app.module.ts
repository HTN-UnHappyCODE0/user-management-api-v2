import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // Cấu hình biến môi trường toàn cục
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'postgres',
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT || '5432', 10),
        username: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        autoLoadEntities: true, // Tự động tải các entity đã đăng ký
        entities: [__dirname + '/**/*.entity{.ts,.js}'], // Đường dẫn đến các entity
        synchronize: true, // Đồng bộ hóa schema cơ sở dữ liệu (chỉ dùng trong phát triển)
      }), // Cấu hình kết nối cơ sở dữ liệu
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
