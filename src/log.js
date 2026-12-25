/**
 * @description Lists Keys with ANSI Escape Codes
 * @author ItsLeMax
 * @readonly
 * @enum { Array<Number> }
 * @since 1.1.1
 */
export const ANSI_COLOR = {
    /** Green/White */
    SUCCESS: [42, 97],
    /** Red/White  */
    ERROR: [41, 97]
}

/**
 * @description Sends a special log to the console
 * @author ItsLeMax
 * @param { ANSI_COLOR } ansi ANSI color codes for back- and foreground
 * @param { String } message message to show inside the log
 * @since 1.1.1
 */
export function log(ansi, message) {

    let prefix;

    if (ansi == ANSI_COLOR.SUCCESS)
        prefix = "SUCCESS";

    if (ansi == ANSI_COLOR.ERROR)
        prefix = "ERROR";

    console.log(`\x1b[${ansi[0]}m` + `\x1b[${ansi[1]}m` + `[${prefix}]` + "\x1b[0m" + " " + message);

}