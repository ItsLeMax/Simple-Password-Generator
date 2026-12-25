const validCharacters = require("./config.json").characters;
const { log, ANSI_COLOR } = require("./log.js");

const DEFAULT_LENGTH = process.argv[2] || 32;

// Error checks

if (isNaN(DEFAULT_LENGTH)) {
    log(ANSI_COLOR.ERROR, "Only Numbers are allowed! | Nur Nummern sind erlaubt!");
    return;
}

if (DEFAULT_LENGTH < 1) {
    log(ANSI_COLOR.ERROR, "You must choose a positive number! | Du musst eine positive Zahl wählen!");
    return;
}

log(ANSI_COLOR.SUCCESS, "Input valid, generating passwords... | Eingabe valide, generiere Passwörter...");

// Generate password

for (let generation = 0; generation < 8; generation++) {

    // Output spacer will be a line to differenciate better between passwords

    let password = "", outputSpacer = "";

    for (let passwordLength = 0; passwordLength < DEFAULT_LENGTH; passwordLength++) {

        // Random character from the char pool of the config

        let char = validCharacters.charAt(Math.floor(Math.random() * validCharacters.length));

        // 50% Chance of making the letter uppercase

        if (char.match(/[a-z]/i) && Math.random() >= .5)
            char = char.toUpperCase();

        password += char;
        outputSpacer += "-";

    }

    console.log(password + "\n" + outputSpacer + "\n");

}