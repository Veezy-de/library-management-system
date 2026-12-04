import { Module } from '@nestjs/common';

import { BorrowRequestsController } from './borrow-requests.controller';
import { BorrowRequestsService } from './borrow-requests.service';

import { AuthModule } from '../auth/auth.module';
import { RolesGuard } from '../auth/guards/roles.guard';

@Module({
  imports: [AuthModule],
  controllers: [BorrowRequestsController],
  providers: [
    BorrowRequestsService,
    RolesGuard,
  ],
})
export class BorrowRequestsModule {}