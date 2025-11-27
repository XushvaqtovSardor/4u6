import { HttpException, HttpStatus } from '@nestjs/common';

export class UserExistException extends HttpException {
  constructor() {
    super('user already exists', HttpStatus.BAD_REQUEST);
  }
}
