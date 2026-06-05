const editor = document.getElementById("editor");
const preview = document.getElementById("preview");

const wordsElement = document.getElementById("words");
const charsElement = document.getElementById("chars");
const readingElement = document.getElementById("readingTime");

/* ======================
   LOAD SAVED CONTENT
====================== */

editor.innerHTML =
    localStorage.getItem("sanrio-content") || "";

updateAll();

/* ======================
   LIVE UPDATE
====================== */

editor.addEventListener("input", updateAll);

function updateAll() {

    const text = editor.innerText || "";

    const cleanedText = text.trim();

    preview.innerHTML =
        editor.innerHTML.trim()
            ? editor.innerHTML
            : "Start typing...";

    const words = cleanedText
        ? cleanedText.split(/\s+/).length
        : 0;

    const chars = cleanedText.length;

    const readingTime =
        words === 0
            ? 0
            : Math.ceil(words / 200);

    wordsElement.textContent = words;
    charsElement.textContent = chars;
    readingElement.textContent =
        `${readingTime} min`;

    localStorage.setItem(
        "sanrio-content",
        editor.innerHTML
    );
}

/* ======================
   TEXT FORMATTING
====================== */

function formatText(command) {

    editor.focus();

    document.execCommand(
        command,
        false,
        null
    );

    updateAll();
}

/* ======================
   COLOR PICKER
====================== */

document
    .getElementById("colorPicker")
    .addEventListener("change", function (e) {

        editor.focus();

        document.execCommand(
            "styleWithCSS",
            false,
            true
        );

        document.execCommand(
            "foreColor",
            false,
            e.target.value
        );

        updateAll();
    });

/* ======================
   FONT FAMILY
====================== */

document
    .getElementById("fontFamily")
    .addEventListener("change", function (e) {

        editor.style.fontFamily =
            e.target.value;

        preview.style.fontFamily =
            e.target.value;
    });

/* ======================
   FONT SIZE
====================== */

document
    .getElementById("fontSize")
    .addEventListener("change", function (e) {

        editor.style.fontSize =
            e.target.value;

        preview.style.fontSize =
            e.target.value;
    });

/* ======================
   CLEAR FORMATTING
====================== */

function clearFormatting() {

    const plainText =
        editor.innerText;

    editor.innerHTML =
        plainText.replace(/\n/g, "<br>");

    updateAll();
}

/* ======================
   PDF EXPORT
====================== */

function exportPDF() {

    const content =
        editor.innerHTML;

    const printWindow =
        window.open("", "_blank");

    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Document</title>

            <style>
                body{
                    font-family: Arial, sans-serif;
                    padding:40px;
                    line-height:1.7;
                    color:#000;
                }
            </style>
        </head>

        <body>
            ${content}
        </body>
        </html>
    `);

    printWindow.document.close();

    setTimeout(() => {
        printWindow.focus();
        printWindow.print();
    }, 300);
}

/* ======================
   TXT EXPORT
====================== */

function exportTXT() {

    const text =
        editor.innerText;

    const blob =
        new Blob(
            [text],
            { type: "text/plain" }
        );

    const link =
        document.createElement("a");

    link.href =
        URL.createObjectURL(blob);

    link.download =
        "document.txt";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(link.href);
}

/* ======================
   RESET SAVED DATA
   Run once in console if needed:
   localStorage.clear();
====================== */