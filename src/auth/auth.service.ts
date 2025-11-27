import { Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from './interfaces/user.interface';
import { UserExistException } from './exceptions/user-exist.exception';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  private users: User[] = [];
  constructor(private jwtService: JwtService) {}

  async register(dto: CreateAuthDto) {
    const exists = this.users.find((u) => u.email === dto.email);
    if (exists) throw new UserExistException();
    const hashed = await bcrypt.hash(dto.password, 10);
    const user: User = {
      id: Date.now(),
      email: dto.email,
      password: hashed,
    };
    this.users.push(user);
    return { message: 'User created' };
  }

  async login(dto: LoginDto) {
    const user = this.users.find((x) => x.email === dto.email);
    if (!user) throw new Error('User not found');
    const match = await bcrypt.compare(dto.password, user.password);
    if (!match) throw new Error('Wrong password');
    const token = this.jwtService.sign({
      id: user.id,
      email: user.email,
    });
    return { token };
  }
  create(_createAuthDto: CreateAuthDto) {
    return 'This action adds a new auth';
  }

  findAll() {
    return 'This action returns all auth';
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, _updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
