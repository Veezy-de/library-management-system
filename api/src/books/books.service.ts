import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { Prisma } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  constructor(private prisma: PrismaService) {}

  // CREATE BOOK
  async create(createBookDto: CreateBookDto) {
    // Check whether the genre exists
    const genre = await this.prisma.genre.findUnique({
      where: { id: createBookDto.genreId },
    });

    if (!genre) {
      throw new NotFoundException('Genre not found');
    }

    try {
      return await this.prisma.book.create({
        data: createBookDto,
        include: {
          genre: true,
        },
      });
    } catch (error: any) {
      if (error.code === 'P2002') {
        throw new ConflictException('A book with this ISBN already exists');
      }

      throw error;
    }
  }

  // GET ALL BOOKS WITH SEARCH, FILTERING AND PAGINATION
  async findAll(query: {
    genreId?: number;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    const {
      genreId,
      search,
      page = 1,
      limit = 10,
    } = query;

    const where: Prisma.BookWhereInput = {};

    // FILTER BY GENRE
    if (genreId) {
      where.genreId = genreId;
    }

    // SEARCH BY TITLE OR AUTHOR
    if (search) {
      where.OR = [
        {
          title: {
            contains: search,
            mode: 'insensitive',
          },
        },
        {
          author: {
            contains: search,
            mode: 'insensitive',
          },
        },
      ];
    }

    // PAGINATION
    const skip = (page - 1) * limit;

    const [books, total] = await this.prisma.$transaction([
      this.prisma.book.findMany({
        where,
        skip,
        take: limit,
        include: {
          genre: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
      }),

      this.prisma.book.count({ where }),
    ]);

    return {
      data: books,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // GET ONE BOOK
  async findOne(id: number) {
    const book = await this.prisma.book.findUnique({
      where: { id },
      include: {
        genre: true,
      },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    return book;
  }

  // UPDATE BOOK
  async update(id: number, updateBookDto: UpdateBookDto) {
    await this.findOne(id);

    // Check whether the new genre exists
    if (updateBookDto.genreId) {
      const genre = await this.prisma.genre.findUnique({
        where: { id: updateBookDto.genreId },
      });

      if (!genre) {
        throw new NotFoundException('Genre not found');
      }
    }

    try {
      return await this.prisma.book.update({
        where: { id },
        data: updateBookDto,
        include: {
          genre: true,
        },
      });
    } catch (error: any) {
      if (error.code === 'P2002') {
        throw new ConflictException('A book with this ISBN already exists');
      }

      throw error;
    }
  }

  // DELETE BOOK
  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.book.delete({
      where: { id },
    });
  }
}