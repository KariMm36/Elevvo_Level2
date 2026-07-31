import { User, CreateUserInput, UpdateUserInput } from '../types';

class UserService {
  private users: User[] = [
    { id: 1, name: 'Karim Mustafa', email: 'karim@example.com', role: 'Developer', createdAt: new Date().toISOString() },
    { id: 2, name: 'Aya Ahmed', email: 'aya@example.com', role: 'Designer', createdAt: new Date().toISOString() }
  ];

  public getAllUsers(): User[] {
    return this.users;
  }

  public getUserById(id: number): User | undefined {
    return this.users.find(u => u.id === id);
  }

  public createUser(input: CreateUserInput): User {
    const newUser: User = {
      id: this.users.length ? Math.max(...this.users.map(u => u.id)) + 1 : 1,
      name: input.name,
      email: input.email,
      role: input.role || 'USER',
      createdAt: new Date().toISOString()
    };
    this.users.push(newUser);
    return newUser;
  }

  public updateUser(id: number, input: UpdateUserInput): User | undefined {
    const user = this.getUserById(id);
    if (!user) return undefined;

    if (input.name !== undefined) user.name = input.name;
    if (input.email !== undefined) user.email = input.email;
    if (input.role !== undefined) user.role = input.role;

    return user;
  }

  public deleteUser(id: number): boolean {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) return false;
    this.users.splice(index, 1);
    return true;
  }
}

export const userService = new UserService();
