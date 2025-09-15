import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtConfigModule } from 'src/jwt/jwt-config.module';
import { JwtConfigService } from 'src/jwt/jwt-config.service';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { GoogleStrategy } from './google.strategy';
import { UserModule } from 'src/user/user.module';
import { JwtStrategy } from './jwt.strategy';

@Module({
    imports: [
        PassportModule,
        JwtModule.registerAsync({
            imports: [JwtConfigModule],
            useExisting: JwtConfigService,
        }),
        UserModule
    ],
    controllers: [AuthController],
    providers: [AuthService, GoogleStrategy, JwtStrategy]
})
export class AuthModule { }
