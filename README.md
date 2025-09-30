---
marp: true
---

# Graphql
GraphQL for Newbie

---

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

---

### Installation

1. Clone the repository
```bash
git clone https://github.com/sothavirak/graphql.git graphql
cd graphql
```

2. Install dependencies
```bash
npm install
```

---

### Running the Project

Start the development server:
```bash
npm run dev
```

Or:
```bash
npm start
```

The GraphQL server will be running and accessible at the URL displayed in the console.

---

## Testing

### Using GraphQL Playground

Once the server is running, open your browser and navigate to:
```
http://localhost:4000/graphql
```

---

### Example Queries

**Query all users:**
```graphql
query {
  users {
    id
    name
    email
  }
}
```

**Query user by ID:**
```graphql
query {
  user(id: "1") {
    id
    name
    email
  }
}
```

---

**Create a new user:**
```graphql
mutation {
  createUser(name: "John Doe", email: "john@example.com") {
    id
    name
    email
  }
}
```

---

**Query all posts:**
```graphql
query {
  posts {
    id
    title
    content
    author {
      id
      name
    }
    comments {
      id
      text
    }
    createdAt
  }
}
```

---

**Query post by ID:**
```graphql
query {
  post(id: "1") {
    id
    title
    content
    author {
      name
      email
    }
    comments {
      id
      text
      author {
        name
      }
    }
    createdAt
  }
}
```

---

**Query posts by user:**
```graphql
query {
  postsByUser(userId: "1") {
    id
    title
    content
    createdAt
  }
}
```

---

**Create a new post:**
```graphql
mutation {
  createPost(
    title: "My First Post"
    content: "This is the content of my first post"
    authorId: "1"
  ) {
    id
    title
    content
    author {
      name
    }
    createdAt
  }
}
```

---

**Create a new comment:**
```graphql
mutation {
  createComment(
    text: "Great post!"
    postId: "1"
    authorId: "2"
  ) {
    id
    text
    author {
      name
    }
    post {
      title
    }
    createdAt
  }
}
```

---

**Delete a post:**
```graphql
mutation {
  deletePost(id: "1")
}
```

### Testing with curl

Alternatively, test the API using curl:
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "{ users { id name email } }"}'
```
