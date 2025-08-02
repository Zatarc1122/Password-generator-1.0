const characters = [
    "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
    "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z",
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
    "~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"
];

const passwordEl = document.getElementById("password");
const generateBtn = document.getElementById("generate");
const lengthInput = document.getElementById("length");
const copyBtn = document.getElementById("copy");

function generatePassword(length) {
    let password = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }
    return password;
}

generateBtn.addEventListener("click", () => {
    const length = parseInt(lengthInput.value) || 12; // Default 12
    if (length < 4 || length > 20) {
        alert("Password length must be between 4 and 20.");
        return;
    }
    const newPassword = generatePassword(length);
    passwordEl.textContent = newPassword;
});

copyBtn.addEventListener("click", () => {
    const password = passwordEl.textContent;
    if (!password || password === "Your Password") {
        alert("No password to copy!");
        return;
    }
    navigator.clipboard.writeText(password).then(() => {
        alert("Password copied to clipboard!");
    }).catch(err => {
        alert("Failed to copy password.");
        console.error(err);
    });
});