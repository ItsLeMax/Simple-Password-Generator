const { STATIC } = require("../config/static");

module.exports.Log = class {

    #message;

    /**
     * @description Creates a log object
     * @author ItsLeMax
     * @param { String } message message to log later
     * @since 1.1.1 
     */
    constructor(message) {
        this.#message = message;
    }

    /**
     * @description Adds new content to the message inside a new line
     * @author ItsLeMax
     * @param { String } content Content or text to add
     * @since 1.1.1
     */
    createNewLine(content) {
        this.#message += STATIC.colors.reset + "\n" + content;
    }

    /**
     * @description Sends the log of the constructor with colors symbolizing an error
     * @author ItsLeMax
     * @since 1.1.1
     */
    sendAsError() {
        console.log(STATIC.colors.error + this.#message + STATIC.colors.reset);
    };

    /**
     * @description Sends the log of the constructor with colors symbolizing success
     * @author ItsLeMax
     * @since 1.1.1
     */
    sendAsSuccess() {
        console.log(STATIC.colors.success + this.#message + STATIC.colors.reset);
    };

};