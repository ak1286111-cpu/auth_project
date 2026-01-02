import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { Mongoose } from 'mongoose';
import { MongooseModule } from '@nestjs/mongoose';
import { Auth, AuthSchema } from './schemas/schema.auth';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './schemas/jwt.strategy';

@Module({
  imports: [
    MongooseModule.forFeature([{
    name : Auth.name, schema : AuthSchema
    }]),

    JwtModule.register({
      secret: 'MY_SECRET_KEY',
      signOptions: { expiresIn: '1d' },
    }),
    PassportModule,
  ],





   providers: [AuthService, JwtStrategy],
  controllers: [AuthController],
})
export class AuthModule {}
