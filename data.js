// In-memory data store
let users = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com' },
  { id: '3', name: 'Charlie Davis', email: 'charlie@example.com' }
];

let posts = [
  {
    id: '1',
    title: 'Introduction to GraphQL',
    content: 'GraphQL is a query language for APIs and a runtime for executing those queries.',
    authorId: '1',
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    title: 'Building APIs with Node.js',
    content: 'Node.js is a powerful platform for building scalable server-side applications.',
    authorId: '1',
    createdAt: '2024-01-16T14:30:00Z'
  },
  {
    id: '3',
    title: 'Apollo Server Best Practices',
    content: 'Learn how to structure your Apollo Server projects for maximum maintainability.',
    authorId: '2',
    createdAt: '2024-01-17T09:15:00Z'
  }
];

let comments = [
  {
    id: '1',
    text: 'Great introduction! Very helpful.',
    postId: '1',
    authorId: '2',
    createdAt: '2024-01-15T11:00:00Z'
  },
  {
    id: '2',
    text: 'Thanks for sharing this!',
    postId: '1',
    authorId: '3',
    createdAt: '2024-01-15T12:30:00Z'
  },
  {
    id: '3',
    text: 'Node.js is indeed powerful. Love this post!',
    postId: '2',
    authorId: '3',
    createdAt: '2024-01-16T15:00:00Z'
  }
];

// Counter for generating new IDs
let userIdCounter = 4;
let postIdCounter = 4;
let commentIdCounter = 4;

module.exports = {
  users,
  posts,
  comments,
  getNextUserId: () => String(userIdCounter++),
  getNextPostId: () => String(postIdCounter++),
  getNextCommentId: () => String(commentIdCounter++)
};