import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  it('returns 0 when a book is returned on time', () => {
    const dueDate = new Date('2026-01-10T00:00:00Z');
    const returnDate = new Date('2026-01-10T00:00:00Z');

    expect(calculateFine(dueDate, returnDate)).toBe(0);
  });

  it('charges KES 30 when a book is returned 3 days late', () => {
    const dueDate = new Date('2026-01-10T00:00:00Z');
    const returnDate = new Date('2026-01-13T00:00:00Z');

    expect(calculateFine(dueDate, returnDate)).toBe(30);
  });
});
