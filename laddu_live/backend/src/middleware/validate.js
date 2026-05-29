import { ApiError } from '../utils/errors.js';

export const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate({ body: req.body, query: req.query, params: req.params }, { abortEarly: false, stripUnknown: true });
  if (error) return next(new ApiError(400, 'Validation failed', error.details.map((item) => item.message)));
  req.validated = value;
  next();
};
