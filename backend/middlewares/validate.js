import sanitize from 'mongo-sanitize';

export const validate = (schema) => (req, res, next) => {
  // Sanitize the incoming request body to prevent NoSQL injection
  const sanitizeBody = sanitize(req.body);

  // Validate the sanitized body using Zod's safeParse
  const result = schema.safeParse(sanitizeBody);

  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
      code: issue.code, // Zod error code (e.g: 'too_small', 'invalid_type')
    }));
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors,
    });
  }
  req.body = result.data;
  next();
};
