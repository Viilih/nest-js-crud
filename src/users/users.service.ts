import { Injectable } from '@nestjs/common';
import { RequestUserDto } from './dto/request-user.dto';
import { ResponseUserDto } from './dto/response-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
  ) {}

  async create(requestUserDto: RequestUserDto): Promise<ResponseUserDto> {
    const newUser = this.userRepository.create(requestUserDto);
    const savedUser = await this.userRepository.save(newUser);
    return new ResponseUserDto(savedUser);
  }

  async findAll(): Promise<ResponseUserDto[]> {
    const users = await this.userRepository.find();
    return users.map((user) => new ResponseUserDto(user));
  }

  async findOne(id: number): Promise<ResponseUserDto | null> {
    const user = await this.userRepository.findOne({ where: { id } });
    return user ? new ResponseUserDto(user) : null;
  }

  async update(
    id: number,
    updateUserDto: Partial<RequestUserDto>,
  ): Promise<ResponseUserDto | null> {
    await this.userRepository.update(id, updateUserDto);
    const updatedUser = await this.userRepository.findOne({ where: { id } });
    return updatedUser ? new ResponseUserDto(updatedUser) : null;
  }

  async remove(id: number): Promise<void> {
    await this.userRepository.delete(id);
  }
}
