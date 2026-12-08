const jwt = require('jsonwebtoken');
const { GraphQLError } = require('graphql');

// replaces apollo-server-express's AuthenticationError, which Apollo Server 4+ removed
class AuthenticationError extends GraphQLError {
  constructor(message) {
    super(message, { extensions: { code: 'UNAUTHENTICATED' } });
  }
}

const secret = process.env.SECRET;
if (!secret) {
  throw new Error(
    'SECRET is not set. Add it to server/.env (see server/.env.example) or to your host’s environment variables.'
  );
}
const expiration = '2h';

module.exports = {
  AuthenticationError,
  signToken: function ({ username, email, _id }) {
    const payload = { username, email, _id };

    return jwt.sign({ data: payload }, secret, { expiresIn: expiration });
  },

  authMiddleware: function ({ req }) {
    // allows token to be sent via req.body, req.query, or headers
    let token = req.body.token || req.query.token || req.headers.authorization;

    // separate "Bearer" from "<tokenvalue"
    if (req.headers.authorization) {
      token = token.split(' ').pop().trim();
    }

    // if no token return request object as is
    if (!token) {
      return req;
    }

    try {
      // decode and attach user data to request object
      const { data } = jwt.verify(token, secret, { maxAge: expiration });
      req.user = data;
    } catch {
      console.log('Invalid token');
    }

    // return updated request object
    return req;
  },
};
