import fs from 'node:fs'
import { ok, warning, error } from './logging/logging.js'
import { fileExists } from './checks/fileExists.js'

ok("Starting...")

// flow: setDifficulty > readDifficulty
export * from './difficulty/setDifficulty.js'
export * from './notes/editNote.js'