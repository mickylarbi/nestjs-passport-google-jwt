import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtConfigModule } from 'src/jwt/jwt-config.module';
import { JwtConfigService } from 'src/jwt/jwt-config.service';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { GoogleStrategy } from './google.strategy';

@Module({
    imports: [
        PassportModule,
        JwtModule.registerAsync({
            imports: [JwtConfigModule],
            useExisting: JwtConfigService,
        })
    ],
    controllers: [AuthController],
    providers: [AuthService, GoogleStrategy]
})
export class AuthModule { }
