export interface JwtPayload {
  /** User UUID (subject) */
  sub: string;
  email: string;
  name: string;
  avatar: string;
}
