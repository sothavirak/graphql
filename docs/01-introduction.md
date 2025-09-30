# Introduction to GraphQL

---

## What is GraphQL?

GraphQL is a **query language for APIs** and a **runtime** for fulfilling those queries with your existing data.

---

## Why GraphQL?

### Traditional REST Problems
- **Over-fetching**: Getting more data than needed
- **Under-fetching**: Making multiple requests for related data
- **Versioning**: Managing different API versions
- **Documentation**: Keeping docs in sync with code

### GraphQL Solutions
- **Precise data fetching**: Ask for exactly what you need
- **Single request**: Get all related data in one query
- **Self-documenting**: Schema serves as documentation
- **Strong typing**: Type safety built-in

---

## Key Concepts

### 1. Schema
The contract between client and server - defines what data is available

### 2. Queries
Read operations - fetch data

### 3. Mutations
Write operations - create, update, delete data

### 4. Resolvers
Functions that return data for each field

---

## GraphQL vs REST

| Feature | REST | GraphQL |
|---------|------|---------|
| Data Fetching | Multiple endpoints | Single endpoint |
| Over/Under-fetching | Common issue | Eliminated |
| Versioning | Required | Not needed |
| Learning Curve | Lower | Higher |
| Flexibility | Limited | High |

---

## When to Use GraphQL?

### Good Fit
- Complex, interconnected data
- Mobile applications (bandwidth concerns)
- Rapidly changing requirements
- Multiple clients with different needs

### Maybe Not
- Simple CRUD operations
- Small team unfamiliar with GraphQL
- Performance-critical public APIs