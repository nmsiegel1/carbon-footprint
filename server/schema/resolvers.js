const { User, Pledge } = require('../models');
const { AuthenticationError, signToken } = require('../utils/auth');

const resolvers = {
  Query: {
    // get all data on a user
    me: async (parent, args, context) => {
      if (context.user) {
        const userData = await User.findOne({ _id: context.user._id })
          .select('-__v -password')
          .populate('homeData')
          .populate('travelData')
          .populate('pledgeData');

        return userData;
      }

      throw new AuthenticationError('Please log in to continue.');
    },

    // get all pledges
    pledges: async () => {
      return Pledge.find().select('-__v');
    },
  },

  Mutation: {
    // add a user
    addUser: async (parent, args) => {
      const user = await User.create(args);
      const token = signToken(user);

      return { token, user };
    },

    // login as a user
    login: async (parent, { email, password }) => {
      const user = await User.findOne({ email });

      if (!user) {
        throw new AuthenticationError(
          "Sorry, that email and password combination doesn't match our records."
        );
      }

      const correctPw = await user.isCorrectPassword(password);

      if (!correctPw) {
        throw new AuthenticationError(
          "Sorry, that email and password combination doesn't match our records."
        );
      }
      const token = signToken(user);
      return { token, user };
    },

    addTravel: async (
      parent,
      { vehicleEmissions, publicTransitEmissions, planeEmissions },
      context
    ) => {
      if (context.user) {
        const updatedUser = await User.findOneAndUpdate(
          { _id: context.user._id },
          {
            $set: {
              travelData: {
                vehicleEmissions,
                publicTransitEmissions,
                planeEmissions,
              },
            },
          },
          { returnDocument: 'after' }
        ).populate('travelData');

        return updatedUser;
      }

      throw new AuthenticationError('Please log in to continue.');
    },

    addHome: async (
      parent,
      { waterEmissions, electricityEmissions, heatEmissions },
      context
    ) => {
      if (context.user) {
        const updatedUser = await User.findOneAndUpdate(
          { _id: context.user._id },
          {
            $set: {
              homeData: { waterEmissions, electricityEmissions, heatEmissions },
            },
          },
          { returnDocument: 'after' }
        ).populate('homeData');

        return updatedUser;
      }

      throw new AuthenticationError('Please log in to continue.');
    },

    // save a pledge to a user
    addPledge: async (parent, args, context) => {
      if (context.user) {
        return await User.findByIdAndUpdate(
          context.user._id,
          { $addToSet: args },
          { returnDocument: 'after' }
        );
      }
      throw new AuthenticationError('Please log in to continue.');
    },

    // remove a pledge
    removePledge: async (parent, args, context) => {
      if (context.user) {
        let updatedUser = await User.findByIdAndUpdate(
          { _id: context.user._id },
          { $pull: args },
          { returnDocument: 'after' }
        );

        return updatedUser;
      }

      throw new AuthenticationError('Please log in to continue.');
    },
  },
};

module.exports = resolvers;
