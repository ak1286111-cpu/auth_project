import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';




@Module({
  
imports: [
    MongooseModule.forRoot('mongodb+srv://mongodata615_db_user:qQJTAA62AF1u2cI2@cluster0.mehelq2.mongodb.net/?appName=Cluster0'),
    AuthModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
