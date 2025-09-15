import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';
import { UserService } from 'src/user/user.service';
import { ConfigService } from '@nestjs/config';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly userService: UserService
    ) { }

    @UseGuards(AuthGuard('google'))
    @Get('google')
    google() { } // redirect to google

    @UseGuards(AuthGuard('google'))
    @Get('google/redirect')
    async googleAuthRedirect(@Req() req, @Res() res) {
        let user: any = await this.userService.findByEmail(req.user.email)
        while (!user) {
            user = await this.userService.create(req.user.email, req.user.displayName)
        }

        const { access_token } = await this.authService.login(user)
        res.redirect(`http://localhost:5173/auth/callback?token=${access_token}`);
    }

    @UseGuards(JwtAuthGuard)
    @Get('profile')
    async getProfile(@Req() req) {
        const user = await this.userService.findByEmail(req.user.email);
        return { ...user, __v: undefined, refreshToken: undefined }
    }
}
