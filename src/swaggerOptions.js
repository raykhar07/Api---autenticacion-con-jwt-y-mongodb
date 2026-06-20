export const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Login API',
      version: '1.0.0',
      description: 'Api rest con jwt, mongodb, nodejs, zod, express y swagger',
    },
    servers: [{
      url: 'http://localhost:3000',
    }],
    components: {
      securitySchemes: {
        'x-access-token': {
          type: 'apiKey',
          in: 'header',
          name: 'x-access-token'
        }
      }
    }
  },
  apis: ['./src/routes/*.js']
}