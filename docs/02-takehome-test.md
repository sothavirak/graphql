# GraphQL Take-Home Test

---

## Instructions

Complete the following exercises using the GraphQL server provided. Test your queries and mutations in GraphQL Playground at `http://localhost:4000/graphql`.

**Time Estimate**: 2-3 hours
**Submission**: Include your queries/mutations and any code changes in your response.

---

## Part 1: Basic Queries (20 points)

### Exercise 1.1 (5 points)
Write a query to fetch all users and display only their names and emails (not IDs).

### Exercise 1.2 (5 points)
Write a query to fetch a specific user by ID and include all their posts with titles only.

### Exercise 1.3 (10 points)
Write a query to fetch all posts, including:
- Post title and content
- Author's name and email
- All comments with the commenter's name

---

## Part 2: Mutations (25 points)

### Exercise 2.1 (10 points)
Create a new user, then create a post for that user. Show both mutations.

### Exercise 2.2 (10 points)
Create a comment on an existing post. Verify it was created by querying the post with its comments.

### Exercise 2.3 (5 points)
Delete a post and verify it was removed.

---

## Part 3: Complex Queries (25 points)

### Exercise 3.1 (10 points)
Write a query that fetches a user and displays:
- User's name and email
- Count of their posts (hint: you may need to fetch all posts and count them)
- Their most recent post with all comments

### Exercise 3.2 (15 points)
Write a query using the `postsByUser` query to get all posts by a specific user, including nested author information and all comments.

---

## Part 4: Schema Extension (30 points)

### Exercise 4.1 (15 points)
Add a new mutation to the schema called `updateUser` that allows updating a user's name and email. Implement the resolver in `resolvers.js`.

**Requirements**:
- Mutation signature: `updateUser(id: ID!, name: String, email: String): User`
- Should update only the fields provided
- Should return the updated user
- Should return null if user doesn't exist

### Exercise 4.2 (15 points)
Add a new query to the schema called `comments` that returns all comments. Implement the resolver.

**Requirements**:
- Query signature: `comments: [Comment!]!`
- Should return all comments from all posts
- Include author and post information

---

## Bonus Challenge (10 points)

Add a `searchPosts` query that accepts a search term and returns posts where the title or content contains that term (case-insensitive).

**Requirements**:
- Query signature: `searchPosts(searchTerm: String!): [Post!]!`
- Should search both title and content fields
- Should be case-insensitive
- Return empty array if no matches

---

## Evaluation Criteria

- **Correctness**: Do the queries/mutations work as specified?
- **Completeness**: Are all required fields included?
- **Code Quality**: Is the code clean and well-structured?
- **Testing**: Did you test your implementations?

---

## Submission Format

Create a document with:
1. All queries/mutations for Parts 1-3
2. Updated `schema.js` file content
3. Updated `resolvers.js` file content
4. Test results showing your implementations work

---

## Helpful Resources

- GraphQL Documentation: https://graphql.org/learn/
- Apollo Server Docs: https://www.apollographql.com/docs/apollo-server/
- Project README: See example queries in the main README.md

---

## Questions?

If you have questions about the requirements, please ask for clarification before starting.