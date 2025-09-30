const typeDefs = `#graphql
  # User type definition
  type User {
    id: ID!
    name: String!
    email: String!
    posts: [Post!]!
  }

  # Post type definition
  type Post {
    id: ID!
    title: String!
    content: String!
    author: User!
    comments: [Comment!]!
    createdAt: String!
  }

  # Comment type definition
  type Comment {
    id: ID!
    text: String!
    author: User!
    post: Post!
    createdAt: String!
  }

  # Query type - read operations
  type Query {
    # Get all users
    users: [User!]!

    # Get a single user by ID
    user(id: ID!): User

    # Get all posts
    posts: [Post!]!

    # Get a single post by ID
    post(id: ID!): Post

    # Get posts by user ID
    postsByUser(userId: ID!): [Post!]!
  }

  # Mutation type - write operations
  type Mutation {
    # Create a new user
    createUser(name: String!, email: String!): User!

    # Create a new post
    createPost(title: String!, content: String!, authorId: ID!): Post!

    # Create a new comment
    createComment(text: String!, postId: ID!, authorId: ID!): Comment!

    # Delete a post
    deletePost(id: ID!): Boolean!
  }
`;

module.exports = typeDefs;