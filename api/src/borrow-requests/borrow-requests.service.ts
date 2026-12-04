import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';
import { BorrowStatus } from '@prisma/client';
import { calculateFine } from './fine-calculator';

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  // PATRON: Create a borrow request
  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });

    if (!book) {
      throw new NotFoundException('Book not found');
    }

    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
      },
    });
  }

  // LIBRARIAN: Retrieve all borrow requests
  async findAll() {
    return this.prisma.borrowRequest.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        book: true,
      },
      orderBy: {
        requestDate: 'desc',
      },
    });
  }

  // LIBRARIAN: Update borrow request status
  async update(id: number, dto: UpdateBorrowRequestDto) {
    const borrowRequest = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!borrowRequest) {
      throw new NotFoundException('Borrow request not found');
    }

    const data: {
      status: BorrowStatus;
      dueDate?: Date;
      returnDate?: Date;
      fineAmount?: number;
    } = {
      status: dto.status,
    };

    if (dto.dueDate) {
      const dueDate = new Date(dto.dueDate);

      if (Number.isNaN(dueDate.getTime())) {
        throw new BadRequestException('Invalid due date');
      }

      data.dueDate = dueDate;
    }

    if (dto.status === BorrowStatus.RETURNED) {
      const dueDate = borrowRequest.dueDate;

      if (!dueDate) {
        throw new BadRequestException(
          'A due date must be assigned before returning this book',
        );
      }

      const returnDate = new Date();

      data.returnDate = returnDate;
      data.fineAmount = calculateFine(dueDate, returnDate);
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data,
    });
  }
}