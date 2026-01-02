import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './schemas/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // ================= SIGNUP =================
  @Post('signup')
  signup(@Body() authDto: AuthDto) {
    return this.authService.signupService(authDto);
  }

  // ================= VERIFY EMAIL =================
  @Get('verify-email')
  verifyEmail(@Query('token') token: string) {
    return this.authService.verifyToken(token);
  }

  // ================= LOGIN =================
  @Post('login')
  login(@Body() body: { email: string; password: string }) {
    return this.authService.loginService(body.email, body.password);
  }
}
