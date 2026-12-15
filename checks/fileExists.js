import fs from 'node:fs'
import {error} from '../logging/logging.js'
/**
 * 
 * @param {string} filePath path to the file
 * @returns {boolean} returns true if the file has been found and false if not.
 */
export async function fileExists(filePath) {
    try {
        await fs.promises.access(filePath);
        return true;
    } catch (err) {
        return false;
    }
}