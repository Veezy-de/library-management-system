import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';

import { Request } from 'express';

import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

interface AuthenticatedRequest extends Request {
  user: {
    userId: number;
    email: string;
    role: string;
  };
}

@Controller()
export class BookingsController {
  constructor(
    private readonly bookingsService: BookingsService,
  ) {}

  // PATRON: View available active spaces
  @Get('spaces')
  @UseGuards(JwtAuthGuard)
  findActiveSpaces() {
    return this.bookingsService.findActiveSpaces();
  }

  // PATRON: Create a booking
  @Post('bookings')
  @UseGuards(JwtAuthGuard)
  create(
    @Req() req: AuthenticatedRequest,
    @Body() dto: CreateBookingDto,
  ) {
    return this.bookingsService.create(
      req.user.userId,
      dto,
    );
  }

  // LIBRARIAN: View all bookings
  @Get('admin/bookings')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  findAll() {
    return this.bookingsService.findAll();
  }
}