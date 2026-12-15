---
"@opsydyn/effect-postcodes-client": major
---

Drop support for Effect 4 betas and regenerate the HTTP client. Upgrade
`effect` and, if used, `@effect/platform-node` to `^4.2.1` alongside the
client. Pass raw postcodes and place codes as before. The generated client
now handles path encoding and rejects empty or dot-only path segments.
