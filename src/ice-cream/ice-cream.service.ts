import { Injectable } from '@nestjs/common';
import { CreateIceCreamDto } from './dto/create-ice-cream.dto.js';
import { UpdateIceCreamDto } from './dto/update-ice-cream.dto.js';

@Injectable()
export class IceCreamService {
  create(createIceCreamDto: CreateIceCreamDto) {
    return 'This action adds a new iceCream';
  }

  findAll() {
    return `This action returns all iceCream`;
  }

  findOne(id: number) {
    return `This action returns a #${id} iceCream`;
  }

  update(id: number, updateIceCreamDto: UpdateIceCreamDto) {
    return `This action updates a #${id} iceCream`;
  }

  remove(id: number) {
    return `This action removes a #${id} iceCream`;
  }
}
