const express = require('express');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@apollo/server/express4');
const cors = require('cors');
const typeDefs = require('./schema');
const resolvers = require('./resolvers');

async function startServer() {
  // Create Express app
  const app = express();
  const PORT = process.env.PORT || 4000;

  // Create Apollo Server instance
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  // Start Apollo Server
  await server.start();

  // Apply middleware
  app.use(cors());
  app.use(express.json());

  // Apply Apollo GraphQL middleware
  app.use('/graphql', expressMiddleware(server));

  // Root endpoint
  app.get('/', (req, res) => {
    res.json({
      message: 'GraphQL API Server',
      graphqlEndpoint: `http://localhost:${PORT}/graphql`,
      apolloStudio: `http://localhost:${PORT}/graphql`
    });
  });

  // Start Express server
  app.listen(PORT, () => {
    console.log(`🚀 Server ready at http://localhost:${PORT}`);
    console.log(`📊 GraphQL endpoint: http://localhost:${PORT}/graphql`);
  });
}

// Start the server
startServer().catch(err => {
  console.error('Error starting server:', err);
});