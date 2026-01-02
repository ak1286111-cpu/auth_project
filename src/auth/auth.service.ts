import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

import { Auth } from './schemas/schema.auth';
import { AuthDto } from './schemas/auth.dto';
import { AuthDocument } from './schemas/schema.auth';

@Injectable()
export class AuthService {

  constructor(
    @InjectModel(Auth.name) private authModel: Model<AuthDocument>,
    private jwtService: JwtService
  ) {}

  async signupService(authDto: AuthDto) {
    const userExist = await this.authModel.findOne({ email: authDto.email });
    if (userExist) {
      throw new BadRequestException('Email already exists');
    }

    const hashPassword = await bcrypt.hash(authDto.password, 10);
    const emailVerifiedToken = uuidv4();

    const user = await this.authModel.create({
      name: authDto.name,
      email: authDto.email,
      phone: authDto.phone,
      password: hashPassword,
      emailVerifiedToken,
      emailVerified: false
    });

    const token = this.jwtService.sign({ id: user._id });

    const verifyLink = `http://localhost:3000/auth/verify-email?token=${emailVerifiedToken}`;

    // Return email verification link/message for Postman
    return {
      message: 'Signup successful. Please verify your email.',
      token,
      verifyLink,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    };
  }

  async loginService(identifier: string, password: string) {
    // identifier can be email or phone
    const user = await this.authModel.findOne({
      $or: [{ email: identifier }, { phone: identifier }]
    });

    if (!user) {
      throw new BadRequestException('Invalid email/phone or password');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new BadRequestException('Invalid email/phone or password');
    }

    if (!user.emailVerified) {
      // generate a new email verify link if not verified
      if (!user.emailVerifiedToken) {
        user.emailVerifiedToken = uuidv4();
        await user.save();
      }
      const verifyLink = `http://localhost:3000/auth/verify-email?token=${user.emailVerifiedToken}`;

      return {
        message: 'Please verify your email first',
        verifyLink, // show the verification link
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
        },
      };
    }

    const token = this.jwtService.sign({ id: user._id, email: user.email });
    user.token = token;
    await user.save();

    return {
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    };
  }

  async verifyToken(token: string) {
    const userToken = await this.authModel.findOne({ emailVerifiedToken: token });

    if (!userToken) {
      throw new BadRequestException('Invalid token');
    }

    userToken.emailVerified = true;
  
    await userToken.save();

    return {
      message: 'Email verified successfully',
    };
  }
}
