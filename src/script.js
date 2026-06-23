const validCharacters = require("./config/config.json").characters;
const intendedLength = process.argv[2] || 32;
const { STATIC } = require("./config/static.js");
const { Log } = require("./util/logger.js");

// Error checks

if (isNaN(intendedLength)) {
    new Log("Only Numbers are allowed! | Nur Nummern sind erlaubt!").sendAsError();
    return;
}

if (intendedLength > STATIC.length.maximum) {
    new Log(`Better choose ${STATIC.length.maximum} characters or less! | Wähle besser ${STATIC.length.maximum} oder weniger Zeichen!`).sendAsError();
    return;
}

if (intendedLength < STATIC.length.minimum) {

    const notEnoughCharacters = `
        Better choose ${STATIC.length.minimum} characters or more! Less would defeat the purpose of this script:
        to generate a powerful password. | Wähle besser ${STATIC.length.minimum} oder mehr Zeichen!
        Weniger würden den Sinn des Skripts zerstören: Ein starkes Passwort zu generieren.
    `;

    new Log(notEnoughCharacters).sendAsError();
    return;

}

// Generate password

for (let generation = 0; generation < 8; generation++) {

    // Output spacer will be a line to differenciate better between passwords

    let password = "", outputSpacer = "";

    for (let passwordLength = 0; passwordLength < intendedLength; passwordLength++) {

        // Random character from the char pool of the config

        let char = validCharacters.charAt(Math.floor(Math.random() * validCharacters.length));

        // 50% Chance of making the letter uppercase

        if (char.match(/[a-z]/i) && Math.random() >= .5)
            char = char.toUpperCase();

        password += char;
        outputSpacer += "-";

    }

    const log = new Log(password);

    log.appendToNewLine(outputSpacer + "\n");
    log.sendAsSuccess();

}