import User from '../models/user.js';

const isCastError = (err) => err.name === 'CastError';

export const getUsers = (req, res, next) => {
  User.find({})
    .then((users) => {
      res.status(200).json(users);
    })
    .catch(next);
};

export const getUser = (req, res, next) => {
  User.findById(req.params.id)
    .then((user) => {
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.status(200).json(user);
    })
    .catch((err) => {
      if (isCastError(err)) {
        return res.status(404).json({ message: 'User not found' });
      }

      next(err);
    });
};

export const createUser = (req, res, next) => {
  User.create(req.body)
    .then((user) => {
      res.status(201).json(user);
    })
    .catch(next);
};

export const updateUser = (req, res, next) => {
  User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  })
    .then((user) => {
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.status(200).json(user);
    })
    .catch((err) => {
      if (isCastError(err)) {
        return res.status(404).json({ message: 'User not found' });
      }

      next(err);
    });
};

export const deleteUser = (req, res, next) => {
  User.findByIdAndDelete(req.params.id)
    .then((user) => {
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.status(200).json(user);
    })
    .catch((err) => {
      if (isCastError(err)) {
        return res.status(404).json({ message: 'User not found' });
      }

      next(err);
    });
};
