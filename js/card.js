const boxes = Array.from(document.querySelectorAll(".digit-box"));
const searchBtn = document.getElementById("searchBtn");
const resultArea = document.getElementById("resultArea");
const seeAllBtn = document.getElementById("seeAllBtn");
const operator = document.getElementById("operator");

// INPUTS
boxes.forEach((box, i) => {
    box.addEventListener("keydown", (e) => {
        if (e.key === "Backspace") {
            if (box.value === "" && i > 0) {
                boxes[i - 1].focus();
                boxes[i - 1].value = "";
                boxes[i - 1].classList.remove("filled");
            } else {
                box.value = "";
                box.classList.remove("filled");
            }
            e.preventDefault();
        }
    });

    box.addEventListener("input", () => {
        let val = box.value.toUpperCase().replace(/[^0-9X]/g, "");

        if (!val) {
            box.value = "";
            box.classList.remove("filled");
            return;
        }

        box.value = val.slice(-1);
        box.classList.add("filled");

        if (i < boxes.length - 1) {
            setTimeout(() => boxes[i + 1].focus(), 60);
        }
    });

    box.addEventListener("focus", () => box.select());
});

// PATTERN
function getPattern() {
    return boxes.map(box => box.value || "X").join("");
}

// RANDOM NUMBER
function generateNumber(pattern) {
    return pattern
        .split("")
        .map(char =>
            char === "X"
                ? Math.floor(Math.random() * 10)
                : char
        )
        .join("");
}

// FORMAT
function formatResult(num) {
    return `+998 ${operator.value} ${num.slice(0, 3)}-${num.slice(3, 5)}-${num.slice(5, 7)}`;
}

// SHAKE
function shakeAll() {
    boxes.forEach(box => {
        box.classList.remove("shake");
        void box.offsetWidth;
        box.classList.add("shake");
    });

    setTimeout(() => {
        boxes.forEach(box => box.classList.remove("shake"));
    }, 400);
}

// SINGLE SEARCH
searchBtn.addEventListener("click", () => {
    searchBtn.classList.add("loading");
    searchBtn.textContent = "Qidirilmoqda...";

    resultArea.innerHTML = `
        <div class="loading-box">
            Mos raqam qidirilmoqda...
        </div>
    `;

    const pattern = getPattern();

    setTimeout(() => {
        const number = generateNumber(pattern);

        resultArea.innerHTML = `
            <div class="result-card">
                <span class="badge">TOPILDI</span>

                <div class="result-number">
                    ${formatResult(number)}
                </div>

                <button class="buy-btn">
                    Tanlash
                </button>
            </div>
        `;

        searchBtn.classList.remove("loading");
        searchBtn.textContent = "Topish";
    }, 900);
});

// SHOW ALL
seeAllBtn.addEventListener("click", () => {

    const pattern = getPattern();

    resultArea.innerHTML = "";

    const wrapper = document.createElement("div");
    wrapper.className = "results-grid";

    for (let i = 0; i < 8; i++) {

        const item = document.createElement("div");
        item.className = "result-card";

        item.innerHTML = `
            <span class="badge">
                ${Math.floor(Math.random() * 90000 + 10000).toLocaleString()} so'm
            </span>

            <div class="result-number">
                ${formatResult(generateNumber(pattern))}
            </div>

            <button class="buy-btn">
                Tanlash
            </button>
        `;

        wrapper.appendChild(item);
    }

    resultArea.appendChild(wrapper);
});

// ENTER
document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        searchBtn.click();
    }
});