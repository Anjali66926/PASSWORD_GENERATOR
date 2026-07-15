// ===============================
// Advanced Password Generator
// Part 1
// ===============================

// Elements
const password = document.getElementById("password");
const length = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const similar = document.getElementById("similar");
const duplicate = document.getElementById("duplicate");
const exclude = document.getElementById("exclude");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const showBtn = document.getElementById("showBtn");

const toast = document.getElementById("toast");

// Character Sets

let upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowerChars = "abcdefghijklmnopqrstuvwxyz";
let numberChars = "0123456789";
let symbolChars = "!@#$%^&*()_-+=<>?/{}[]";

// Secure Random Number

function secureRandom(max){

    const array = new Uint32Array(1);

    crypto.getRandomValues(array);

    return array[0] % max;

}

// Shuffle Password

function shuffle(str){

    let arr = str.split("");

    for(let i = arr.length-1; i>0; i--){

        let j = secureRandom(i+1);

        [arr[i],arr[j]] = [arr[j],arr[i]];

    }

    return arr.join("");

}

// Toast

function showToast(message){

    toast.innerHTML = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2000);

}

// Length Slider

length.addEventListener("input",()=>{

    lengthValue.innerHTML = length.value;

});

// Generate Button

generateBtn.addEventListener("click",()=>{

    generatePassword();

});

// Password Generator

function generatePassword(){

    let chars="";

    if(uppercase.checked)
        chars+=upperChars;

    if(lowercase.checked)
        chars+=lowerChars;

    if(numbers.checked)
        chars+=numberChars;

    if(symbols.checked)
        chars+=symbolChars;

    if(chars.length===0){

        showToast("Select at least one option");

        return;

    }

    // Remove Similar Characters

    if(similar.checked){

        chars = chars.replace(/[O0Il1]/g,'');

    }

    // Remove Excluded Characters

    if(exclude.value.trim()!=""){

        let remove = exclude.value;

        chars = chars.split("").filter(c=>!remove.includes(c)).join("");

    }

    let result="";

    while(result.length<length.value){

        let random = chars[secureRandom(chars.length)];

        if(duplicate.checked){

            if(result.includes(random))
                continue;
        }

        result+=random;

    }

    result = shuffle(result);

    password.value = result;

    updateStrength(result);

    updateStatistics(result);

    generateQRCode(result);

    saveHistory(result);

}

// Copy

copyBtn.addEventListener("click",()=>{

    if(password.value=="")
        return;

    navigator.clipboard.writeText(password.value);

    showToast("Password Copied");

});

// Show Hide

showBtn.addEventListener("click",()=>{

    if(password.type==="password"){

        password.type="text";

        showBtn.innerHTML='<i class="fa-solid fa-eye-slash"></i>';

    }

    else{

        password.type="password";

        showBtn.innerHTML='<i class="fa-solid fa-eye"></i>';

    }

});
// ===============================
// Advanced Password Generator
// Part 2
// ===============================

// Elements
const strengthFill = document.getElementById("strengthFill");
const strengthText = document.getElementById("strengthText");

const entropy = document.getElementById("entropy");
const crackTime = document.getElementById("crackTime");

const upperCount = document.getElementById("upperCount");
const lowerCount = document.getElementById("lowerCount");
const numberCount = document.getElementById("numberCount");
const symbolCount = document.getElementById("symbolCount");

const themeBtn = document.getElementById("themeBtn");

// -----------------------------
// Password Strength
// -----------------------------

function updateStrength(pass){

    let score = 0;

    if(pass.length >= 8) score++;
    if(pass.length >= 12) score++;
    if(/[A-Z]/.test(pass)) score++;
    if(/[a-z]/.test(pass)) score++;
    if(/[0-9]/.test(pass)) score++;
    if(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pass)) score++;

    let width = 0;
    let color = "";
    let text = "";

    if(score <= 2){

        width = 25;
        color = "#ff4d4d";
        text = "Weak";

    }

    else if(score <= 4){

        width = 60;
        color = "#ffa500";
        text = "Medium";

    }

    else{

        width = 100;
        color = "#00c853";
        text = "Strong";

    }

    strengthFill.style.width = width + "%";
    strengthFill.style.background = color;

    strengthText.innerHTML = "Strength : " + text;

    calculateEntropy(pass);

}

// -----------------------------
// Entropy
// -----------------------------

function calculateEntropy(pass){

    let pool = 0;

    if(/[A-Z]/.test(pass)) pool += 26;
    if(/[a-z]/.test(pass)) pool += 26;
    if(/[0-9]/.test(pass)) pool += 10;
    if(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pass)) pool += 32;

    let bits = Math.round(pass.length * Math.log2(pool));

    entropy.innerHTML = bits + " bits";

    estimateCrackTime(bits);

}

// -----------------------------
// Crack Time
// -----------------------------

function estimateCrackTime(bits){

    let years = Math.pow(2,bits) / 1000000000 / 60 / 60 / 24 / 365;

    if(years < 1){

        crackTime.innerHTML = "Less than 1 Year";

    }

    else if(years < 100){

        crackTime.innerHTML = years.toFixed(1) + " Years";

    }

    else if(years < 1000000){

        crackTime.innerHTML = "Thousands of Years";

    }

    else{

        crackTime.innerHTML = "Millions of Years";

    }

}

// -----------------------------
// Password Statistics
// -----------------------------

function updateStatistics(pass){

    let upper = 0;
    let lower = 0;
    let number = 0;
    let symbol = 0;

    for(let ch of pass){

        if(/[A-Z]/.test(ch))
            upper++;

        else if(/[a-z]/.test(ch))
            lower++;

        else if(/[0-9]/.test(ch))
            number++;

        else
            symbol++;

    }

    upperCount.innerHTML = upper;
    lowerCount.innerHTML = lower;
    numberCount.innerHTML = number;
    symbolCount.innerHTML = symbol;

}

// -----------------------------
// Theme
// -----------------------------

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    }

    else{

        themeBtn.innerHTML =
        '<i class="fa-solid fa-moon"></i>';

    }

});

// -----------------------------
// Auto Generate First Password
// -----------------------------

window.onload = ()=>{

    generatePassword();

};
// ===============================
// Advanced Password Generator
// Part 3
// ===============================

const historyList = document.getElementById("historyList");
const favoriteList = document.getElementById("favoriteList");

const saveBtn = document.getElementById("saveBtn");
const clearHistory = document.getElementById("clearHistory");

const txtBtn = document.getElementById("txtBtn");
const csvBtn = document.getElementById("csvBtn");

// -----------------------------
// Local Storage Keys
// -----------------------------

const HISTORY_KEY = "passwordHistory";
const FAVORITE_KEY = "favoritePasswords";

// -----------------------------
// Save History
// -----------------------------

function saveHistory(pass){

    let history = JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];

    history.unshift(pass);

    if(history.length > 10){

        history.pop();

    }

    localStorage.setItem(HISTORY_KEY,JSON.stringify(history));

    loadHistory();

}

// -----------------------------
// Load History
// -----------------------------

function loadHistory(){

    let history = JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];

    historyList.innerHTML = "";

    history.forEach((item,index)=>{

        let li = document.createElement("li");

        li.innerHTML = `
        ${item}
        <button onclick="copyHistory(${index})">
        <i class="fa-solid fa-copy"></i>
        </button>
        `;

        historyList.appendChild(li);

    });

}

// -----------------------------
// Copy History
// -----------------------------

function copyHistory(index){

    let history = JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];

    navigator.clipboard.writeText(history[index]);

    showToast("Copied");

}

// -----------------------------
// Clear History
// -----------------------------

clearHistory.addEventListener("click",()=>{

    localStorage.removeItem(HISTORY_KEY);

    loadHistory();

    showToast("History Cleared");

});

// -----------------------------
// Save Favorite
// -----------------------------

saveBtn.addEventListener("click",()=>{

    if(password.value==="") return;

    let fav = JSON.parse(localStorage.getItem(FAVORITE_KEY)) || [];

    if(!fav.includes(password.value)){

        fav.unshift(password.value);

    }

    localStorage.setItem(FAVORITE_KEY,JSON.stringify(fav));

    loadFavorites();

    showToast("Saved");

});

// -----------------------------
// Load Favorites
// -----------------------------

function loadFavorites(){

    let fav = JSON.parse(localStorage.getItem(FAVORITE_KEY)) || [];

    favoriteList.innerHTML="";

    fav.forEach((item,index)=>{

        let li=document.createElement("li");

        li.innerHTML=`
        ${item}
        <button onclick="copyFavorite(${index})">
        <i class="fa-solid fa-copy"></i>
        </button>
        <button onclick="deleteFavorite(${index})">
        <i class="fa-solid fa-trash"></i>
        </button>
        `;

        favoriteList.appendChild(li);

    });

}

// -----------------------------
// Copy Favorite
// -----------------------------

function copyFavorite(index){

    let fav=JSON.parse(localStorage.getItem(FAVORITE_KEY)) || [];

    navigator.clipboard.writeText(fav[index]);

    showToast("Favorite Copied");

}

// -----------------------------
// Delete Favorite
// -----------------------------

function deleteFavorite(index){

    let fav=JSON.parse(localStorage.getItem(FAVORITE_KEY)) || [];

    fav.splice(index,1);

    localStorage.setItem(FAVORITE_KEY,JSON.stringify(fav));

    loadFavorites();

    showToast("Deleted");

}

// -----------------------------
// Export TXT
// -----------------------------

txtBtn.addEventListener("click",()=>{

    if(password.value==="") return;

    let blob=new Blob([password.value],{type:"text/plain"});

    let a=document.createElement("a");

    a.href=URL.createObjectURL(blob);

    a.download="password.txt";

    a.click();

});

// -----------------------------
// Export CSV
// -----------------------------

csvBtn.addEventListener("click",()=>{

    if(password.value==="") return;

    let csv="Password\n"+password.value;

    let blob=new Blob([csv],{type:"text/csv"});

    let a=document.createElement("a");

    a.href=URL.createObjectURL(blob);

    a.download="password.csv";

    a.click();

});

// -----------------------------
// QR Code
// -----------------------------

function generateQRCode(pass){

    const qr=document.getElementById("qrcode");

    qr.innerHTML="";

    if(pass==="") return;

    new QRCode(qr,{

        text:pass,

        width:180,

        height:180,

        colorDark:"#000000",

        colorLight:"#ffffff"

    });

}

// -----------------------------
// Initial Load
// -----------------------------

loadHistory();

loadFavorites();
// ===============================
// Advanced Password Generator
// Part 4 (Final)
// ===============================

// ---------- Common Password Check ----------

const commonPasswords = [
    "123456",
    "password",
    "qwerty",
    "abc123",
    "admin",
    "welcome",
    "letmein",
    "111111",
    "000000"
];

function checkCommonPassword(pass){

    if(commonPasswords.includes(pass.toLowerCase())){

        showToast("⚠ Common Password Detected!");

        strengthFill.style.width="10%";
        strengthFill.style.background="red";
        strengthText.innerHTML="Very Weak";

    }

}

// ---------- Sequential Pattern Check ----------

function hasSequential(password){

    let sequences=[
        "0123456789",
        "1234567890",
        "abcdefghijklmnopqrstuvwxyz"
    ];

    password=password.toLowerCase();

    for(let seq of sequences){

        for(let i=0;i<seq.length-3;i++){

            let sub=seq.substring(i,i+4);

            if(password.includes(sub))
                return true;

        }

    }

    return false;

}

// ---------- Suggestion ----------

function giveSuggestion(pass){

    let tips=[];

    if(pass.length<12)
        tips.push("Increase Length");

    if(!/[A-Z]/.test(pass))
        tips.push("Add Uppercase");

    if(!/[a-z]/.test(pass))
        tips.push("Add Lowercase");

    if(!/[0-9]/.test(pass))
        tips.push("Add Numbers");

    if(!/[!@#$%^&*]/.test(pass))
        tips.push("Add Symbols");

    if(hasSequential(pass))
        tips.push("Avoid Sequential Characters");

    if(tips.length>0){

        console.log("Suggestions:");

        tips.forEach(t=>console.log("- "+t));

    }

}

// ---------- Auto Regenerate ----------

let autoGenerate=null;

function startAutoGenerate(seconds){

    clearInterval(autoGenerate);

    autoGenerate=setInterval(()=>{

        generatePassword();

    },seconds*1000);

}

// ---------- Keyboard Shortcuts ----------

document.addEventListener("keydown",(e)=>{

    if(e.ctrlKey && e.key==="g"){

        e.preventDefault();

        generatePassword();

    }

    if(e.ctrlKey && e.key==="c"){

        e.preventDefault();

        if(password.value!=""){

            navigator.clipboard.writeText(password.value);

            showToast("Copied");

        }

    }

});

// ---------- Theme Colors ----------

const colors=[
"#2575fc",
"#00b894",
"#8e44ad",
"#e67e22",
"#e91e63"
];

let colorIndex=0;

function changeTheme(){

    colorIndex++;

    if(colorIndex>=colors.length)
        colorIndex=0;

    document.documentElement.style.setProperty(
        "--theme",
        colors[colorIndex]
    );

}

// Double click logo to change theme

document.querySelector("h1").addEventListener("dblclick",()=>{

    changeTheme();

    showToast("Theme Changed");

});

// ---------- Password Score ----------

function calculateScore(pass){

    let score=0;

    score+=pass.length*4;

    if(/[A-Z]/.test(pass))
        score+=10;

    if(/[a-z]/.test(pass))
        score+=10;

    if(/[0-9]/.test(pass))
        score+=10;

    if(/[!@#$%^&*]/.test(pass))
        score+=15;

    if(hasSequential(pass))
        score-=20;

    if(score<0)
        score=0;

    console.log("Password Score:",score);

}

// ---------- Generate Wrapper ----------

const oldGenerate=generatePassword;

generatePassword=function(){

    oldGenerate();

    let pass=password.value;

    checkCommonPassword(pass);

    giveSuggestion(pass);

    calculateScore(pass);

};

// ---------- Start Auto Generation ----------

// Uncomment if required

// startAutoGenerate(30);

// ---------- Welcome ----------

console.log("Advanced Password Generator Loaded Successfully");