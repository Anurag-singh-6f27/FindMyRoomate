import bcrypt from 'bcryptjs'
import { env } from '../config/env.js'

// Passwords are NEVER stored. We store a bcrypt hash: a one-way, salted, deliberately slow
// function. bcrypt generates a random salt per password and embeds it in the hash string,
// e.g. "$2a$12$<22-char salt><31-char hash>", so two users with the same password get
// different hashes.
export const hashPassword = (plain) => bcrypt.hash(plain, env.bcryptRounds)
export const verifyPassword = (plain, hash) => bcrypt.compare(plain, hash)

// Used when the email doesn't exist, so "unknown email" takes as long as "wrong password".
// This stops attackers from discovering which emails are registered by measuring response time.
export const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', env.bcryptRounds)
