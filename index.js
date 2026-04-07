import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { typeDefs } from './schema.js';
import { games, reviews, authors } from './_db.js';

const resolvers = {
  Query: {
    games: () => games,
    reviews: () => reviews,
    authors: () => authors,
    review: (_, args) => reviews.find((review) => review.id === args.id),
    game: (_, args) => games.find((game) => game.id === args.id),
    author: (_, args) => authors.find((author) => author.id === args.id),
    verifiedAuthors: () => authors.filter((author) => author.verified),
  },
  Game: {
    reviews: (parent) => {
      return reviews.filter((review) => review.gameId === parent.id);
    },
    authors: (parent) => {
      const gameReviews = reviews.filter(
        (review) => review.gameId === parent.id,
      );
      const authorIds = gameReviews.map((review) => review.authorId);
      return authors.filter((author) => authorIds.includes(author.id));
    },
  },
  Review: {
    game: (parent) => games.find((game) => game.id === parent.gameId),
  },
  Author: {
    reviews: (parent) =>
      reviews.filter((review) => review.authorId === parent.id),
  },
  Mutation: {
    deleteGame: (_, args) => {
      const gameIndex = games.findIndex((game) => game.id === args.id);
      if (gameIndex === -1) return null;
      const [deletedGame] = games.splice(gameIndex, 1);
      return deletedGame;
    },
    addGame: (_, args) => {
      const newGame = {
        id: String(games.length + 1),
        ...args.input,
      };
      games.push(newGame);
      console.log(games.length);
      return newGame;``
    },
    addReview: (_, args) => {
      const newReview = {
        id: String(reviews.length + 1),
        rating: args.input.rating,
        content: args.input.content,
        gameId: args.input.gameId,
        authorId: args.input.authorId,
      };
      reviews.push(newReview);
      return newReview;
    },
    addAuthor: (_, args) => {
      const newAuthor = {
        id: String(authors.length + 1),
        name: args.input.name,
        verified: args.input.verified,
      };
      authors.push(newAuthor);
      return newAuthor;
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`🚀  Server ready at: ${url}`);
