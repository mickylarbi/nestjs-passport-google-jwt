import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private readonly jwtService: JwtService) { }

    async validateOAuthLogin(user: any) {
        const payload = { email: user.email, sub: user.email }
        return this.jwtService.sign(payload)
    }
}
