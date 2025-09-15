import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { Profile, Strategy, VerifyCallback } from 'passport-google-oauth20';
import { UserService } from "src/user/user.service";

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
    constructor(private readonly configService: ConfigService) {
        super({
            clientID: configService.get<string>('GOOGLE_CLIENT_ID')!,
            clientSecret: configService.get<string>('GOOGLE_CLIENT_SECRET')!,
            callbackURL: 'http://localhost:3000/auth/google/redirect',
            passReqToCallback: true,
            scope: ['email', 'profile'],
        });
    }

    async validate(_, __, ___, profile: Profile, done: VerifyCallback) {
        const { _json, displayName, } = profile
        done(null, { email: _json.email, displayName })
    }
}