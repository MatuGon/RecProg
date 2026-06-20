import { ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { UpdateSupplierDto } from './dto/update-supplier.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SuppliersService {
  constructor(private prismaService: PrismaService) { }

  async create(createSupplierDto: CreateSupplierDto) {
    try {
      const existingSupplier = await this.prismaService.supplier.findFirst({
        where: {
          name: createSupplierDto.name,
        },
      });

      if (existingSupplier) {
        throw new NotFoundException(
          'El proveedor con ese nombre ya está en uso',
        );
      }

      if (createSupplierDto.email) {
        const existingEmail = await this.prismaService.supplier.findFirst({
          where: {
            email: createSupplierDto.email,
          },
        });

        if (existingEmail) {
          throw new NotFoundException(
            'El correo electrónico ya está en uso',
          );
        }
      }

      return await this.prismaService.supplier.create({
        data: createSupplierDto,
      });
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async findAll() {
    try {
      return await this.prismaService.supplier.findMany({
        orderBy: {
          name: 'asc',
        },
      });
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async findOne(id: number) {
    try {
      const supplier = await this.prismaService.supplier.findUnique({
        where: {
          id,
        },
      });

      if (!supplier) {
        throw new NotFoundException('Proveedor no encontrado');
      }

      return supplier;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async update(id: number, updateSupplierDto: UpdateSupplierDto) {
    try {
      await this.findOne(id);

      if (updateSupplierDto.name) {
        const existingSupplier = await this.prismaService.supplier.findFirst({
          where: {
            name: updateSupplierDto.name,
          },
        });

        if (existingSupplier && existingSupplier.id !== id) {
          throw new NotFoundException(
            'El nombre del proveedor ya está en uso',
          );
        }
      }

      if (updateSupplierDto.email) {
        const existingEmail = await this.prismaService.supplier.findFirst({
          where: {
            email: updateSupplierDto.email,
          },
        });

        if (existingEmail && existingEmail.id !== id) {
          throw new NotFoundException(
            'El correo electrónico ya está en uso',
          );
        }
      }

      return await this.prismaService.supplier.update({
        where: {
          id,
        },
        data: updateSupplierDto,
      });
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async remove(id: number) {
    try {
      await this.findOne(id);

      return await this.prismaService.supplier.delete({
        where: {
          id,
        },
      });
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
}