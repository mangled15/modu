import { readDifficulty } from '../difficulty/readDifficulty.js'
import { ok, warning, error } from '../logging/logging.js'
import { verbose } from '../logging/verbose.js'
import { writeToDiff } from '../writing/writing.js'


/**
 * @typedef {Object} noteAnimationProperties
 * @property {boolean} [spawnEffect] - should the note have a spawn effect? Either true or false. Default = true
 * @property {boolean} [disableNoteGravity] - when true, notes will no longer do their animation where they float up. Default = false
 * @property {boolean} [disableNoteLook] - when true, notes will no longer rotate towards the player. Default = false
 * @property {boolean} [disableBadCutDirection] - when true, the note cannot be cut from wrong direction. Default = false
 * @property {boolean} [disableBadCutSpeed] - when true, the note cannot be cut with insufficient speed. Default = false
 * @property {boolean} [disableBadCutSaberType] - when true, the note cannot be cut with the wrong saber. Default = false
 * @property {string} [link] - when cut, all notes with the same link string will also be cut.
 * @property {boolean} [uninteractable] - when true, the note/wall cannot be interacted with. This means notes cannot be cut and walls will not interact with sabers/putting your head in the wall. Notes will still count towards your score.
 * @property {string} [track] - a very powerful property. Assigns a track to an object. You can animate a track so that all of the objects assigned to that track get animated as well at the same time.
 * @property {{
 *      position?: [][]
 *      localPosition?: [][]
 *      offsetPosition?: [][]
 *      definitePosition?: [][]
 *      rotation?: [][]
 *      localRotation?: [][]
 *      offsetWorldRotation?: [][]
 *      dissolve?: [][]
 *      dissolveArrow?: [][]
 *      scale?: [][]
 * }} [animation]
 */

/**
 * Animates a note | Recommended to use with a for loop
 * @param {number} beat - the beat the note is on that you want to animate
 * @param {noteAnimationProperties} properties - how should the note behave?
 */
export async function editNote(beat, properties) {
    const verboseEnabled = verbose()
    const json = await readDifficulty()

    let colorNotes

    try {
        colorNotes = json.colorNotes
    } catch (err) {
        error(`>> json.colorNotes << | Cannot get colorNotes`)
    }

    colorNotes.forEach(note => {
        if (note.b == beat) {
            note.customData = properties
        }
    });

    await writeToDiff(json)
}