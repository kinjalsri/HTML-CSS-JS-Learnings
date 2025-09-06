function genratePass(passwordLen, includeUppercase, includeLowerCase, includeNumbers, includeSymbols)
{
    const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+[]{}|;:,.<>?';

    let allChars = '';
    if (includeUppercase) allChars += upperCaseChars;
    if (includeLowerCase) allChars += lowerCaseChars;
    if (includeNumbers) allChars += numberChars;
    if (includeSymbols) allChars += symbolChars;

    if (allChars.length === 0) 
    {
        throw new Error('At least one character type must be selected');
    }

    let password = '';
    for (let i = 0; i < passwordLen; i++) {
        const randomIndex = Math.floor(Math.random() * allChars.length);
        password += allChars[randomIndex];
    }

    return password;
}

const passwordLen = 6; 
const includeUppercase = true;
const includeLowerCase = true;
const includeNumbers = true;
const includeSymbols = false;

const password = genratePass(passwordLen, includeUppercase, includeLowerCase, includeNumbers, includeSymbols);
console.log("Generated Password:", password);

