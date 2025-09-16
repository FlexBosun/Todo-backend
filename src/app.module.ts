import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { TypeOrmModule } from '@nestjs/typeorm';
import { TaskModule } from './task/task.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root', // 👈 your MySQL username
      password: 'Ajibola1.', // 👈 your MySQL password
      database: 'tododb', // 👈 your DB name
      autoLoadEntities: true,
      logging: true,
      synchronize: true, // 👈 auto-create tables (turn off in production!)
    }),
    TaskModule,
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
