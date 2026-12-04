import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { BookingStatus } from '@prisma/client';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  // PATRON: Retrieve all active spaces
  async findActiveSpaces() {
    return this.prisma.space.findMany({
      where: {
        isActive: true,
      },
      select: {
        id: true,
        name: true,
        description: true,
        capacity: true,
      },
      orderBy: {
        name: 'asc',
      },
    });
  }

  // PATRON: Create a space booking
  async create(userId: number, dto: CreateBookingDto) {
    // Validate booking time
    if (dto.startTime >= dto.endTime) {
      throw new BadRequestException(
        'Start time must be earlier than end time',
      );
    }

    // Check whether the space exists and is active
    const space = await this.prisma.space.findUnique({
      where: { id: dto.spaceId },
    });

    if (!space || !space.isActive) {
      throw new NotFoundException('Space not found or inactive');
    }

    // Convert the date into a date-only value
    const bookingDate = new Date(
      `${dto.date.substring(0, 10)}T00:00:00.000Z`,
    );

    // Check for overlapping confirmed bookings
    const existingBooking = await this.prisma.booking.findFirst({
      where: {
        spaceId: dto.spaceId,
        date: bookingDate,
        status: BookingStatus.CONFIRMED,
        startTime: {
          lt: dto.endTime,
        },
        endTime: {
          gt: dto.startTime,
        },
      },
    });

    if (existingBooking) {
      throw new ConflictException(
        'This space is already booked during the selected time',
      );
    }

    // Create the booking
    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        date: bookingDate,
        startTime: dto.startTime,
        endTime: dto.endTime,
      },
      include: {
        space: true,
      },
    });
  }

  // LIBRARIAN: Retrieve all bookings
  async findAll() {
    return this.prisma.booking.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        space: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}