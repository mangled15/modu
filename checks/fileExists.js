import fs from 'node:fs/promises'
/**
 * 
 * @param {string} filePath path to the file
 * @returns {boolean} returns true if the file has been found and false if not.
 */
export async function fileExists(filePath) {
    try {
        await fs.access(filePath);
        return true;
    } catch {
        return false;
    }
}