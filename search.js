const panel = document.querySelector(".search-panel");
const searchField = document.querySelector("#search");
const searchStatus = document.querySelector("#search-status");
const content = document.querySelector(".main-content");
const groups = document.querySelectorAll(".cards-container");

function filterCards() {
    const query = searchField.value.trim().toLowerCase();
    let total = 0;

    for (const group of groups) {
        let matches = 0;
        for (const card of group.querySelectorAll(".card")) {
            const text = card.textContent.toLowerCase().replace(/\s+/g, " ");
            card.hidden = !text.includes(query);
            if (!card.hidden) matches++;
        }
        group.hidden = matches === 0;
        group.previousElementSibling.hidden = group.hidden;
        total += matches;
    }

    searchStatus.textContent = !query ? "" : total === 0
        ? "No matches. Try another title or artist."
        : `${total} ${total === 1 ? "result" : "results"}`;
}

function showHome() {
    searchField.value = "";
    filterCards();
    panel.hidden = true;
    content.scrollTop = 0;
    document.querySelector("#home-link").focus();
}

document.querySelector("#search-link").addEventListener("click", (event) => {
    event.preventDefault();
    panel.hidden = false;
    content.scrollTop = 0;
    searchField.focus();
});

document.querySelector("#home-link").addEventListener("click", (event) => {
    event.preventDefault();
    showHome();
});

document.querySelector(".browse-shows").addEventListener("click", () => {
    searchField.value = "";
    filterCards();
    panel.hidden = true;
});

searchField.addEventListener("input", filterCards);
searchField.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        event.preventDefault();
        showHome();
    }
});
