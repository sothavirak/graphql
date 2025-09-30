const { users, posts, comments, getNextUserId, getNextPostId, getNextCommentId } = require('./data');

const resolvers = {
  Query: {
    // Get all users
    users: () => users,

    // Get a single user by ID
    user: (parent, args) => {
      return users.find(user => user.id === args.id);
    },

    // Get all posts
    posts: () => posts,

    // Get a single post by ID
    post: (parent, args) => {
      return posts.find(post => post.id === args.id);
    },

    // Get posts by user ID
    postsByUser: (parent, args) => {
      return posts.filter(post => post.authorId === args.userId);
    }
  },

  Mutation: {
    // Create a new user
    createUser: (parent, args) => {
      const newUser = {
        id: getNextUserId(),
        name: args.name,
        email: args.email
      };
      users.push(newUser);
      return newUser;
    },

    // Create a new post
    createPost: (parent, args) => {
      const newPost = {
        id: getNextPostId(),
        title: args.title,
        content: args.content,
        authorId: args.authorId,
        createdAt: new Date().toISOString()
      };
      posts.push(newPost);
      return newPost;
    },

    // Create a new comment
    createComment: (parent, args) => {
      const newComment = {
        id: getNextCommentId(),
        text: args.text,
        postId: args.postId,
        authorId: args.authorId,
        createdAt: new Date().toISOString()
      };
      comments.push(newComment);
      return newComment;
    },

    // Delete a post
    deletePost: (parent, args) => {
      const index = posts.findIndex(post => post.id === args.id);
      if (index === -1) return false;

      // Remove associated comments
      comments = comments.filter(comment => comment.postId !== args.id);

      // Remove the post
      posts.splice(index, 1);
      return true;
    }
  },

  // Field resolvers for User type
  User: {
    posts: (parent) => {
      return posts.filter(post => post.authorId === parent.id);
    }
  },

  // Field resolvers for Post type
  Post: {
    author: (parent) => {
      return users.find(user => user.id === parent.authorId);
    },
    comments: (parent) => {
      return comments.filter(comment => comment.postId === parent.id);
    }
  },

  // Field resolvers for Comment type
  Comment: {
    author: (parent) => {
      return users.find(user => user.id === parent.authorId);
    },
    post: (parent) => {
      return posts.find(post => post.id === parent.postId);
    }
  }
};

module.exports = resolvers;