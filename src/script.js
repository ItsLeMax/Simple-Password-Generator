const validCharacters = require("../run/config.json").characters;
const intendedLength = process.argv[2] || 32;

const LENGTH = {
    maximum: 237,
    minimum: 4
};

const COLORS = {
    error: "\x1b[31m",
    reset: "\x1b[0m"
};

// Error checks

if (isNaN(intendedLength)) {

    console.error(
        COLORS.error +
        "Only Numbers are allowed!" + "\n" +
        "Nur Nummern sind erlaubt!" +
        COLORS.reset
    );

    return;

}

if (intendedLength > LENGTH.maximum) {

    console.error(
        COLORS.error +
        `Better choose ${LENGTH.maximum} characters or less!` + "\n" +
        `Wähle besser ${LENGTH.maximum} oder weniger Zeichen!` +
        COLORS.reset
    );

    return;
}

if (intendedLength < LENGTH.minimum) {

    console.error(
        COLORS.error +
        `Better choose ${LENGTH.minimum} characters or more! Less would defeat the purpose of this script: to generate a powerful password.` + "\n" +
        `Wähle besser ${LENGTH.minimum} oder mehr Zeichen! Weniger würden den Sinn des Skripts zerstören: Ein starkes Passwort zu generieren.` +
        COLORS.reset
    );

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

    console.log("\x1b[32m" + password + COLORS.reset + "\n" + outputSpacer + "\n");

}