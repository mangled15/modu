import fs from 'node:fs'
/**
 * 
 * @param {string} filePath path to the file
 * @returns {boolean} returns true if the file has been found and false if not.
 */
export function fileExists(filePath) {
    try {
        fs.accessSync(filePath);
        return true;
    } catch (err){
        console.log(err)
        return false;
    }
}