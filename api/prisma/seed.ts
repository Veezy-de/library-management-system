import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create book genres
  const genres = [
    {
      name: 'Technology',
      description: 'Books about computers, programming and technology.',
    },
    {
      name: 'Science',
      description: 'Books about scientific discoveries and research.',
    },
    {
      name: 'Fiction',
      description: 'Fictional stories and novels.',
    },
    {
      name: 'Business',
      description: 'Books about business, leadership and entrepreneurship.',
    },
  ];

  for (const genre of genres) {
    await prisma.genre.upsert({
      where: { name: genre.name },
      update: { description: genre.description },
      create: genre,
    });
  }

  // Retrieve the created genres
  const allGenres = await prisma.genre.findMany();

  const technology = allGenres.find((g) => g.name === 'Technology')!;
  const science = allGenres.find((g) => g.name === 'Science')!;
  const fiction = allGenres.find((g) => g.name === 'Fiction')!;
  const business = allGenres.find((g) => g.name === 'Business')!;

  // Sample books
  const books = [
    { title: 'Clean Code', author: 'Robert C. Martin', isbn: '9780132350884', publishedYear: 2008, genreId: technology.id },
    { title: 'The Pragmatic Programmer', author: 'Andrew Hunt', isbn: '9780135957059', publishedYear: 2019, genreId: technology.id },
    { title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', isbn: '9780262046305', publishedYear: 2022, genreId: technology.id },
    { title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', isbn: '9780596517748', publishedYear: 2008, genreId: technology.id },

    { title: 'A Brief History of Time', author: 'Stephen Hawking', isbn: '9780553380163', publishedYear: 1988, genreId: science.id },
    { title: 'The Selfish Gene', author: 'Richard Dawkins', isbn: '9780198788607', publishedYear: 1976, genreId: science.id },
    { title: 'Cosmos', author: 'Carl Sagan', isbn: '9780345539434', publishedYear: 1980, genreId: science.id },
    { title: 'The Gene', author: 'Siddhartha Mukherjee', isbn: '9781476733524', publishedYear: 2016, genreId: science.id },

    { title: 'Things Fall Apart', author: 'Chinua Achebe', isbn: '9780385474542', publishedYear: 1958, genreId: fiction.id },
    { title: 'The Hobbit', author: 'J.R.R. Tolkien', isbn: '9780547928227', publishedYear: 1937, genreId: fiction.id },
    { title: '1984', author: 'George Orwell', isbn: '9780451524935', publishedYear: 1949, genreId: fiction.id },
    { title: 'The Alchemist', author: 'Paulo Coelho', isbn: '9780061122415', publishedYear: 1988, genreId: fiction.id },

    { title: 'Rich Dad Poor Dad', author: 'Robert Kiyosaki', isbn: '9781612680194', publishedYear: 1997, genreId: business.id },
    { title: 'The Lean Startup', author: 'Eric Ries', isbn: '9780307887894', publishedYear: 2011, genreId: business.id },
    { title: 'Good to Great', author: 'Jim Collins', isbn: '9780066620992', publishedYear: 2001, genreId: business.id },
    { title: 'Start with Why', author: 'Simon Sinek', isbn: '9781591846444', publishedYear: 2009, genreId: business.id },
  ];

  // Insert or update books using ISBN as the unique identifier
  for (const book of books) {
    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: {
        title: book.title,
        author: book.author,
        publishedYear: book.publishedYear,
        genreId: book.genreId,
      },
      create: book,
    });
  }

  console.log('Database seeding completed successfully!');
  console.log(`Genres available: ${allGenres.length}`);
  console.log(`Books processed: ${books.length}`);
}

main()
  .catch((error) => {
    console.error('Error while seeding database:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });