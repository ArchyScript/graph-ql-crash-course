export const typeDefs = `#graphql 
  # game object 
  type Game {
    id: ID!
    title: String!
    platform: [String!]!
    reviews: [Review!]
    authors: [Author!]
  }
  # review object
  type Review {
    id: ID! 
    rating: Int!
    content: String
    game: Game!
    author: Author! 
  }

  # author object 
  type Author {
    id: ID!
    name: String!
    verified: Boolean!
    reviews: [Review!] 
  }

  type Book {
    title: String
    author: String
  }

# the query type is special: it lists all of the available queries that clients can execute, along with the return type for each. In this case, the "games" query returns an array of zero or more Games (defined above).
    type Query {
      games: [Game]
      reviews: [Review]
      authors: [Author]
      game(id: ID!): Game
      review(id: ID!): Review
      author(id: ID!): Author
      verifiedAuthors: [Author]
    }
    type Mutation {
      deleteGame(id: ID!): Game
      addGame(input: AddGameInput!): Game
      addReview(input: AddReviewInput!): Review
      addAuthor(input: AddAuthorInput!): Author
    }
    input AddGameInput {
      title: String!
      platform: [String!]!
    }
    input AddReviewInput {
      rating: Int!  
      content: String
      gameId: ID!
      authorId: ID!
    }
    input AddAuthorInput {
      name: String!
      verified: Boolean!
    }
  `;

// int, float, string, boolean, and ID.
