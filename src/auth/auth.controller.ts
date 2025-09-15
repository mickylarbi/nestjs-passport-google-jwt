import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @UseGuards(AuthGuard('google'))
    @Get('google')
    google() { } // redirect to google

    @UseGuards(AuthGuard('google'))
    @Get('google/redirect')
    async googleAuthRedirect(@Req() req, @Res() res) {
        const jwt = await this.authService.validateOAuthLogin(req.user)
        res.redirect(`http://localhost:5173/auth/callback?token=${jwt}`);
    }
}
