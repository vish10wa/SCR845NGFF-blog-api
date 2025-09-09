<<<<<<< HEAD
# Blog API

A RESTful API for a blog application built with Node.js, Express, and MongoDB.

## Features

- User authentication and authorization (JWT)
- CRUD operations for blog posts
- Comments on posts
- User profiles
- Advanced filtering, sorting, and pagination
- Rate limiting and security best practices
- API documentation with Swagger

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Documentation**: Swagger/OpenAPI
- **Testing**: Jest, Supertest
- **Code Quality**: ESLint, Prettier

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/blog-api.git
   cd blog-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Update the `.env` file with your configuration.

4. Start the development server:
   ```bash
   npm run dev
   ```

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with hot-reload
- `npm test` - Run tests
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run docs` - Generate API documentation

## API Documentation

Once the server is running, you can access the API documentation at:

- **Swagger UI**: http://localhost:3000/api-docs
- **API Base URL**: http://localhost:3000/api

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
NODE_ENV=development
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=90d
JWT_COOKIE_EXPIRES=90
EMAIL_HOST=smtp.mailtrap.io
EMAIL_PORT=2525
EMAIL_USERNAME=your_email_username
EMAIL_PASSWORD=your_email_password
EMAIL_FROM=Blog API <noreply@blogapi.com>
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/logout` - Logout user
- `POST /api/auth/forgot-password` - Request password reset
- `PATCH /api/auth/reset-password/:token` - Reset password
- `PATCH /api/auth/update-password` - Update password (protected)

### Users

- `GET /api/users` - Get all users (admin only)
- `GET /api/users/me` - Get current user profile
- `PATCH /api/users/update-me` - Update current user profile
- `DELETE /api/users/delete-me` - Delete current user account
- `GET /api/users/:id` - Get user by ID
- `PATCH /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

### Posts

- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create a new post (authenticated)
- `GET /api/posts/:id` - Get post by ID
- `PATCH /api/posts/:id` - Update post (author or admin)
- `DELETE /api/posts/:id` - Delete post (author or admin)
- `POST /api/posts/:id/like` - Like/unlike a post
- `GET /api/posts/user/:userId` - Get posts by user

### Comments

- `GET /api/posts/:postId/comments` - Get comments for a post
- `POST /api/posts/:postId/comments` - Create a comment (authenticated)
- `GET /api/comments/:id` - Get comment by ID
- `PATCH /api/comments/:id` - Update comment (author or admin)
- `DELETE /api/comments/:id` - Delete comment (author or admin)
- `POST /api/comments/:id/like` - Like/unlike a comment

## Testing

Run the test suite:

```bash
npm test
```

## Deployment

### Prerequisites

- A MongoDB database (MongoDB Atlas recommended for production)
- Node.js environment
- Environment variables configured

### Steps

1. Build the application:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

### PM2 (Production Process Manager)

For production, it's recommended to use PM2 to manage the Node.js process:

```bash
# Install PM2 globally
npm install -g pm2

# Start the application
pm2 start dist/server.js --name "blog-api"

# Other useful PM2 commands
pm2 list          # List all processes
pm2 logs          # View logs
pm2 monit         # Monitor resources
pm2 reload all    # Reload all applications
pm2 delete all    # Stop and delete all applications
```

## Security Best Practices

- Use HTTPS in production
- Implement rate limiting
- Set secure HTTP headers
- Sanitize user input
- Use parameterized queries
- Implement proper authentication and authorization
- Keep dependencies up to date
- Use environment variables for sensitive data

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [Mongoose](https://mongoosejs.com/)
- [JWT](https://jwt.io/)
- [Swagger](https://swagger.io/)
=======
# SCR845NGFF-blog-api
>>>>>>> fe0c7426851ed0a0aed527ab915ce3cd2551991a
