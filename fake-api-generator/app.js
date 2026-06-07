const output = document.getElementById("output");

const names = [
    "John Smith",
    "Michael Brown",
    "Emma Wilson",
    "Sophia Davis",
    "Ali Khan",
    "Farhan Ahmed",
    "Sarah Taylor",
    "David Wilson",
    "James Miller"
];

const countries = [
    "USA",
    "Canada",
    "Germany",
    "Australia",
    "Pakistan",
    "UAE",
    "Turkey",
    "France",
    "Japan"
];

let currentData = "";

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const downloadBtn = document.getElementById("downloadBtn");

generateBtn.addEventListener("click", generateData);
copyBtn.addEventListener("click", copyJSON);
downloadBtn.addEventListener("click", downloadJSON);

function generateData() {

    const name = names[Math.floor(Math.random() * names.length)];
    const id = Math.floor(1000 + Math.random() * 9000);

    const username = name.toLowerCase().replace(/\s/g, "") + id;

    const data = {
        id: id,
        name: name,
        username: username,
        email: username + "@gmail.com",
        phone: "+1-555-" + id,
        country: countries[Math.floor(Math.random() * countries.length)],
        createdAt: new Date().toLocaleString()
    };

    currentData = JSON.stringify(data, null, 4);

    output.textContent = currentData;
}

function copyJSON() {

    if (currentData === "") {
        alert("Generate data first!");
        return;
    }

    navigator.clipboard.writeText(currentData)
    .then(() => {

        copyBtn.textContent = "Copied ✓";

        setTimeout(() => {
            copyBtn.textContent = "Copy JSON";
        }, 2000);

    })
    .catch(() => {

        const textarea = document.createElement("textarea");

        textarea.value = currentData;

        document.body.appendChild(textarea);

        textarea.select();
        textarea.setSelectionRange(0, 99999);

        document.execCommand("copy");

        document.body.removeChild(textarea);

        copyBtn.textContent = "Copied ✓";

        setTimeout(() => {
            copyBtn.textContent = "Copy JSON";
        }, 2000);

    });
}

function downloadJSON() {

    if (currentData === "") {
        alert("Generate data first!");
        return;
    }

    const blob = new Blob(
        [currentData],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "fake-api-data.json";

    document.body.appendChild(a);

    a.click();

    document.body.removeChild(a);

    URL.revokeObjectURL(url);
}

// Generate first data automatically
generateData();