import { Controller, Get, Post, Body, Patch, Param, Delete, NotFoundException } from '@nestjs/common';
import { IceCreamService } from './ice-cream.service.js';
import { CreateIceCreamDto } from './dto/create-ice-cream.dto.js';
import { UpdateIceCreamDto } from './dto/update-ice-cream.dto.js';

@Controller('ice-cream')
export class IceCreamController {
  constructor(private readonly iceCreamService: IceCreamService) {}

  @Post()
  create(@Body() createIceCreamDto: CreateIceCreamDto) {
    return this.iceCreamService.create(createIceCreamDto);
  }

  @Get()
  findAll() {
    return this.iceCreamService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.iceCreamService.findOne(+id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateIceCreamDto: UpdateIceCreamDto) {
     try {
          return await this.iceCreamService.update(+id, updateIceCreamDto);
        } catch {
          throw new NotFoundException("Nincs ilyen ID-jű torta");
        }
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.iceCreamService.remove(+id);
  }
}
