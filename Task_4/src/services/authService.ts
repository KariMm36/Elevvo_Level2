import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { JWT_SECRET, UserPayload } from '../middleware/authMiddleware';

export interface UserRecord {
  id: number;
  email: string;
  passwordHash: string;
  role: 'USER' | 'ADMIN';
  createdAt: string;
}

class AuthService {
  private users: UserRecord[] = [];

  constructor() {
    // Seed default admin and user for testing
    this.seedUsers();
  }

  private async seedUsers() {
    const adminHash = await bcrypt.hash('Admin@123', 10);
    const userHash = await bcrypt.hash('User@123', 10);

    this.users.push(
      { id: 1, email: 'admin@elevvo.com', passwordHash: adminHash, role: 'ADMIN', createdAt: new Date().toISOString() },
      { id: 2, email: 'karim@elevvo.com', passwordHash: userHash, role: 'USER', createdAt: new Date().toISOString() }
    );
  }

  public async register(email: string, passwordPlain: string, role: 'USER' | 'ADMIN' = 'USER'): Promise<{ user: Omit<UserRecord, 'passwordHash'>; token: string }> {
    const existing = this.users.find(u => u.email === email);
    if (existing) {
      throw new Error('User already exists');
    }

    const passwordHash = await bcrypt.hash(passwordPlain, 10);
    const newUser: UserRecord = {
      id: this.users.length + 1,
      email,
      passwordHash,
      role,
      createdAt: new Date().toISOString()
    };

    this.users.push(newUser);

    const payload: UserPayload = { id: newUser.id, email: newUser.email, role: newUser.role };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

    const { passwordHash: _, ...userWithoutPassword } = newUser;
    return { user: userWithoutPassword, token };
  }

  public async login(email: string, passwordPlain: string): Promise<{ user: Omit<UserRecord, 'passwordHash'>; token: string }> {
    const user = this.users.find(u => u.email === email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(passwordPlain, user.passwordHash);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    const payload: UserPayload = { id: user.id, email: user.email, role: user.role };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

    const { passwordHash: _, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
  }

  public getUsers(): Omit<UserRecord, 'passwordHash'>[] {
    return this.users.map(({ passwordHash, ...user }) => user);
  }
}

export const authService = new AuthService();
