import { readDifficulty } from '../difficulty/readDifficulty.js'
import { ok, warning, error } from '../logging/logging.js'
import { verbose } from '../logging/verbose.js'
import { setDifficulty } from '../main.js'

const verboseEnabled = verbose()
const json = readDifficulty()
export async function editNote() {
    console.log(json)
}