const sortBy = (list, key, desc) => {
    const copy = [...list];
    copy.sort = (a, b) => {
        if (typeof a[key] === "string") return a[key].localeCompare(b[key]);
    };
    if (desc) copy.reverse();
    return copy;
}


const search = (list, keyword) => {

}


const posterUrl = (path, size) => {
    return "https://image.tmdb.org/t/p/" + size + path;
}


function renderCards(list) {
    const board = document.querySelector(".board");
    board.innerHTML = "";
    for (const m of list) {
        const card = document.createElement("article");
        card.className = "card";
        if (m.rating >= 8) { card.classList.add("hot"); }
        card.innerHTML = `
            <img class="poster" src="${posterUrl(m.poster, "w342")}" alt="${m.title} 포스터">
            <span class="badge">${m.rating}</span>
            <div class="info">
                <h2>${m.title}</h2>
                <p class="year">${m.year}</p>
                <button class="like" type="button">♥</button>
            </div>`;
        board.appendChild(card);
    }
    document.getElementById("count").textContent = list.length + "편";
    updateLikeCount();
    if (list.length === 0) {
        board.classList.add("is-empty");
    } else {
        board.classList.remove("is-empty");
    }
}