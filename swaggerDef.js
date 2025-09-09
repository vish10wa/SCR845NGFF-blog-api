const swaggerJsdoc = require('swagger-jsdoc');
const packageJson = require('./package.json');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Blog API',
      version: packageJson.version,
      description: 'A RESTful API for a blog application',
      contact: {
        name: 'API Support',
        email: 'support@blogapi.com',
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000/api',
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        User: {
          type: 'object',
          required: ['username', 'email', 'password', 'passwordConfirm'],
          properties: {
            username: {
              type: 'string',
              description: 'Username for the user',
              example: 'johndoe',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Email address of the user',
              example: 'john@example.com',
            },
            password: {
              type: 'string',
              format: 'password',
              description: 'Password for the user account',
              minLength: 8,
              example: 'password123',
            },
            passwordConfirm: {
              type: 'string',
              format: 'password',
              description: 'Confirmation of the password',
              example: 'password123',
            },
            role: {
              type: 'string',
              enum: ['user', 'admin'],
              default: 'user',
              description: 'Role of the user',
            },
          },
        },
        Post: {
          type: 'object',
          required: ['title', 'content', 'author'],
          properties: {
            title: {
              type: 'string',
              description: 'Title of the post',
              example: 'Getting Started with Node.js',
            },
            content: {
              type: 'string',
              description: 'Content of the post',
              example: 'This is a sample blog post content...',
            },
            author: {
              type: 'string',
              format: 'ObjectId',
              description: 'ID of the user who created the post',
              example: '507f1f77bcf86cd799439011',
            },
            tags: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Tags for categorizing the post',
              example: ['nodejs', 'javascript', 'backend'],
            },
            status: {
              type: 'string',
              enum: ['draft', 'published'],
              default: 'draft',
              description: 'Status of the post',
            },
            featuredImage: {
              type: 'string',
              description: 'URL of the featured image',
              example: 'https://example.com/image.jpg',
            },
          },
        },
        Comment: {
          type: 'object',
          required: ['content', 'post', 'author'],
          properties: {
            content: {
              type: 'string',
              description: 'Content of the comment',
              example: 'Great post! Thanks for sharing.',
            },
            post: {
              type: 'string',
              format: 'ObjectId',
              description: 'ID of the post this comment belongs to',
              example: '507f1f77bcf86cd799439011',
            },
            author: {
              type: 'string',
              format: 'ObjectId',
              description: 'ID of the user who created the comment',
              example: '507f1f77bcf86cd799439011',
            },
            parentComment: {
              type: 'string',
              format: 'ObjectId',
              description: 'ID of the parent comment if this is a reply',
              example: '507f1f77bcf86cd799439011',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            status: {
              type: 'string',
              example: 'error',
            },
            message: {
              type: 'string',
              example: 'Error message',
            },
          },
        },
      },
      responses: {
        UnauthorizedError: {
          description: 'Access token is missing or invalid',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error',
              },
              example: {
                status: 'error',
                message: 'Please authenticate',
              },
            },
          },
        },
        NotFound: {
          description: 'Resource not found',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error',
              },
              example: {
                status: 'error',
                message: 'Resource not found',
              },
            },
          },
        },
        ValidationError: {
          description: 'Validation error',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Error',
              },
              example: {
                status: 'error',
                message: 'Validation error',
                errors: [
                  {
                    field: 'email',
                    message: 'Please provide a valid email',
                  },
                ],
              },
            },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./src/routes/*.js', './src/models/*.js'],
};

const specs = swaggerJsdoc(options);

module.exports = specs;
