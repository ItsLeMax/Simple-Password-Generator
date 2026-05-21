const validCharacters = require("./config.json").characters;
const intendedLength = process.argv[2] || 32;

const OPTIONS = {
    length: {
        maximum: 237,
        minimum: 4
    },
    colors: {
        error: "\x1b[31m",
        reset: "\x1b[0m"
    }
};

// Error checks

if (isNaN(intendedLength)) {

    console.error(
        OPTIONS.colors.error +
        "Only Numbers are allowed!" + "\n" +
        "Nur Nummern sind erlaubt!" +
        OPTIONS.colors.reset
    );

    return;

}

if (intendedLength > OPTIONS.length.maximum) {

    console.error(
        OPTIONS.colors.error +
        `Better choose ${OPTIONS.length.maximum} characters or less!` + "\n" +
        `Wähle besser ${OPTIONS.length.maximum} oder weniger Zeichen!` +
        OPTIONS.colors.reset
    );

    return;
}

if (intendedLength < OPTIONS.length.minimum) {

    console.error(
        OPTIONS.colors.error +
        `Better choose ${OPTIONS.length.minimum} characters or more! Less would defeat the purpose of this script: to generate a powerful password.` + "\n" +
        `Wähle besser ${OPTIONS.length.minimum} oder mehr Zeichen! Weniger würden den Sinn des Skripts zerstören: Ein starkes Passwort zu generieren.` +
        OPTIONS.colors.reset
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

    console.log("\x1b[32m" + password + OPTIONS.colors.reset + "\n" + outputSpacer + "\n");

}