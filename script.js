// Assumes 'countries' is already available in scope, e.g., imported or globally defined

const selectTag = document.querySelectorAll("select");
const translateBtn = document.querySelector("#transfer");
const fromText = document.querySelector("#fromText");
const toText = document.querySelector("#toText");
const icons = document.querySelectorAll("img");

// Populate language options
selectTag.forEach((tag, id) => {
    for (const countryCode in countries) {
        let selected = "";
        if (id === 0 && countryCode === "en-GB") selected = "selected";
        if (id === 1 && countryCode === "hi-IN") selected = "selected";

        const option = `<option value="${countryCode}" ${selected}>${countries[countryCode]}</option>`;
        tag.insertAdjacentHTML("beforeend", option);
    }
});

// Translate button functionality
translateBtn.addEventListener("click", () => {
    const text = fromText.value.trim();
    const translateFrom = selectTag[0].value;
    const translateTo = selectTag[1].value;

    if (!text) {
        alert("Please enter text to translate.");
        return;
    }

    const apiURL = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${translateFrom}|${translateTo}`;

    fetch(apiURL)
        .then(res => res.json())
        .then(data => {
            toText.value = data.responseData.translatedText;
        })
        .catch(() => {
            alert("Translation failed. Please check your connection or try again.");
        });
});

// Copy and Speak functionality
icons.forEach(icon => {
    icon.addEventListener("click", ({ target }) => {
        const isFrom = target.id === "from";
        const text = isFrom ? fromText.value : toText.value;

        if (!text) return;

        if (target.classList.contains("copy")) {
            navigator.clipboard.writeText(text);
        } else {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = isFrom ? selectTag[0].value : selectTag[1].value;
            speechSynthesis.speak(utterance);
        }
    });
});
