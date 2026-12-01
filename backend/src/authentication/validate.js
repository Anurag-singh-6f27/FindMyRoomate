// Replaces req.body with the parsed (trimmed, lower-cased, defaulted) version, or forwards a ZodError.
export const validate = (schema) => (req, _res, next) => {
  const result = schema.safeParse(req.body ?? {})
  if (!result.success) return next(result.error)
  req.body = result.data
  next()
}
