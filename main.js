import { ok, warning, error } from './logging/logging.js'
import { verbose } from './logging/verbose.js'

if (verbose()) {
    ok("Starting...")
}

// info
export * from './info/setInfo.js'
export * from './difficulty/setDifficulty.js'

// notes
export * from './notes/editNote.js'
export * from './notes/editNotesInBetween.js'

// lighting
export * from './lighting/addLightEvent.js'

export * from './lighting/editLightEvent.js'
export * from './lighting/editLightEventInBetween.js'

// writing
export * from './writing/finalWrite.js'