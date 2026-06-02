import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common';
import { Response } from 'express';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { GoogleAuthGuard } from './guards/google-auth.guard';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly config: ConfigService,
  ) {}

  /**
   * Step 1 — Redirect user to Google's OAuth consent screen.
   * Passport intercepts this before the handler body runs.
   */
  @Get('google')
  @UseGuards(GoogleAuthGuard)
  googleLogin() {
    // Guard redirects automatically; this body never executes
  }

  /**
   * Step 2 — Google redirects back here after user approves.
   * Passport calls GoogleStrategy.validate(), attaches the user to req.user,
   * then we sign a JWT and redirect to the React app with the token as a query param.
   */
  @Get('google/callback')
  @UseGuards(GoogleAuthGuard)
  googleCallback(@Req() req: any, @Res() res: Response) {
    const token = this.authService.signJwt(req.user);
    const clientUrl = this.config.get<string>('CLIENT_URL');
    // Redirect to the React callback page; it will extract the token and store it
    res.redirect(`${clientUrl}/auth/callback?token=${token}`);
  }

  /**
   * Protected endpoint — returns the currently authenticated user's profile.
   * Useful for the client to rehydrate user state after a page refresh.
   */
  @Get('me')
  @UseGuards(JwtAuthGuard)
  getMe(@Req() req: any) {
    const { id, email, name, avatar, templates, createdAt } = req.user;
    return { id, email, name, avatar, templates, createdAt };
  }
}
