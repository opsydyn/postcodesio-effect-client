# @opsydyn/effect-postcodes-client

## 2.0.0

### Major Changes

- d862545: Drop support for Effect 4 betas and regenerate the HTTP client. Upgrade
  `effect` and, if used, `@effect/platform-node` to `^4.2.1` alongside the
  client. Pass raw postcodes and place codes as before. The generated client
  now handles path encoding and rejects empty or dot-only path segments.

## 1.0.0

### Major Changes

- 088b54f: Sync postcodes.io upstream spec v20.0.0

## 0.2.0

### Minor Changes

- 8a536bc: Expose the full postcodes.io postcode and place API through `PostcodesClient`,
  including validated text-or-coordinate search, bulk lookup, nearest, random,
  terminated, Scottish, outcode, and place operations with public runtime result
  schemas.
