import fs from 'node:fs'
import { ok, warning, error } from './logging/logging.js'
import { fileExists } from './checks/fileExists.js'

ok("Starting...")

export * from './info/setDifficulty.js'