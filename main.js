let data = [];

function buildData() {
    let mode = document.getElementById("mode").value;
    data = [];

    if (mode === "number") {
        for (let i = 1; i <= 100; i++) {
            data.push({
                num: i,
                word: numberToTurkish(i),
                sym: "-"
            });
        }
    }

    if (mode === "greek") {
        greek.forEach((g, i) => {
            data.push({
                num: i + 1,
                word: g[0],
                sym: g[1]
            });
        });
    }

    if (mode === "elements") {
        elements.forEach((e) => {
            data.push({
                num: e[0],
                word: e[3],
                sym: e[2]
            });
        });
    }

    if (mode === "emotions") {
        emotions.forEach((e, i) => {
            data.push({
                num: i + 1,
                word: e[1],
                sym: e[2]
            });
        });
    }
    
    if (mode === "colors") {
        colors.forEach((c, i) => {
            data.push({
                num: c[1],
                word: c[0],
                sym: c[2],
            });
        });
    }
    
    if (mode === "rpg") {
        rpg.forEach((c, i) => {
            data.push({
                num: i + 1,
                word: c[0],
                sym: c[1],
            });
        });
    }
    
    if (mode === "provinces") {
        provinces.forEach(p => {
            data.push({
                num: p[0],   // plaka
                word: p[1],  // il adı
                sym: p[2]    // emoji
            });
        });
    }
    if (mode === "countries") {
        countries.forEach(c => {
            data.push({
                num: c[0],   // ISO code
                word: c[1],  // ülke adı
                sym: c[2]    // bayrak
            });
        });
    }
    if (mode === "measurements") {
        measurements.forEach(c => {
            data.push({
                num: c[1],
                word: c[0],
                sym: c[2]
            });
        });
    }
    
    if (mode === "materials") {
        materials.forEach((c, i) => {
            data.push({
                num: i + 1,
                word: c[0],
                sym: c[1]
            });
        });
    }
    
}

function render() {
    buildData();

    let tbody = document.getElementById("list");
    tbody.innerHTML = "";

    data.forEach((item, i) => {
        let tr = document.createElement("tr");

        if (document.getElementById("mode").value === "emotions") {
            tr.classList.add("emotion-row");
        }

        tr.innerHTML = `
            <td>${i + 1}</td>
            <td>${item.num}</td>
            <td>${item.word}</td>
            <td>${item.sym}</td>
        `;

        tbody.appendChild(tr);
    });
}

function sortList() {
    let tbody = document.getElementById("list");
    let rows = Array.from(tbody.querySelectorAll("tr"));

    let sorted = rows.sort((a, b) =>
        a.children[2].innerText.localeCompare(b.children[2].innerText, 'tr')
    );

    sorted.forEach((row, i) => {
        row.children[0].innerText = i + 1;
    });

    tbody.innerHTML = "";
    sorted.forEach(r => tbody.appendChild(r));
}

function copyList() {
    let rows = Array.from(document.querySelectorAll("tbody tr"));

    let text = rows.map(r =>
        Array.from(r.children).map(td => td.innerText).join(" | ")
    ).join("\n");

    navigator.clipboard.writeText(text);
}