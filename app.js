// app.js : 실습과제 #3 출발선 키트(교수 제공, https://github.com/martin-yeo/web-hw3a) / 이름(학번)
// Step 0이 끝난 상태입니다. #2의 sortBy, search와 12주차 저장소의 posterUrl, renderCards만 있고 실행하는 줄은 없습니다.
// Step 1부터 안내문대로 합니다(renderCards 네 군데 고치기 ⇒ 맨 아래에 renderCards(movies);로 그려 보기).

// ===== 실습과제 #2와 12주차 저장소에서 가져온 함수 =====

// posterUrl : 포스터 경로, 크기 ⇒ TMDB 이미지 주소(문자열)
function posterUrl(path, size) {
    return "https://image.tmdb.org/t/p/" + size + path;
}

// sortBy : 영화 배열, 키 이름, 내림차순 여부 ⇒ 정렬한 새 배열(원본은 그대로)
function sortBy(list, key, desc) {
    const copy = [...list];
    copy.sort((a, b) => {
        if (typeof a[key] === "string") return a[key].localeCompare(b[key]);
        return a[key] - b[key];
    });
    if (desc) copy.reverse();
    return copy;
}

// search : 배열, 검색어 ⇒ 제목에 검색어가 든 새 배열(대소문자, 앞뒤 공백 무시)
function search(list, keyword) {
    const k = keyword.trim().toLowerCase();
    return list.filter(m => m.title.toLowerCase().includes(k));
}

// renderCards : 영화 배열 ⇒ 보드에 카드 생성(반환값 없음)
function renderCards(list) {
    const board = document.querySelector(".board");
    board.innerHTML = "";
    for (const m of list) {
        const card = document.createElement("article");
        card.className = "card";
        if (m.rating >= 8) {
            card.classList.add("hot");
        }
        // TODO Step 1 (가): 아래 카드 제목 <h2>를 <h3>으로(#1의 .info h3에 맞춤)
        // TODO Step 1 (나): 카드에 data-type, data-title 속성 붙이기(setAttribute)
        // TODO Step 1 (다): 박스오피스 카드(m.type === "boxoffice")에만 순위 배지 <span class="rank">
        // TODO Step 1 (라): m.poster가 null이면 card에 no-poster, <img> 대신 대체 표지 <div class="poster-fallback">
        card.setAttribute("data-type", m.type);
        card.setAttribute("data-title", m.title);
        if (m.type === "boxoffice") {
            rank = `<span class="rank">${m.rank}</span>`;
        }
        if (m.poster === null) {
            card.classList.add("no-poster");
        }

        let poster = `<img class="poster" src="${posterUrl(m.poster, "w342")}" alt="${m.title} 포스터">`;
        if (m.poster === null) {
            card.classList.add("no-poster");
            poster = `<div class="poster-fallback">${m.title[0]}</div>`;
        }

        let heart = "like";
        if (liked.includes(m.title)) {
            heart = "like liked";
        }
        card.innerHTML = `
      <span class="badge">${m.rating}</span>
      <div class="info">
        <h3>${m.title}</h3>
        <p class="year">${m.year}</p>
        <button class="${heart}" type="button">♥</button>
      </div>`;
        board.appendChild(card);
    }
    document.getElementById("count").textContent = list.length + "편";
    document.getElementById("likeCount").textContent = liked.length;
    if (list.length === 0){
        board.classList.add("is-empty");
    } else {
        board.classList.remove("is-empty");
    }
}
renderCards(movies);

function getView() {
    const keyword = document.getElementById("q").value;
    const type = document.querySelector('input[name="type"]:checked').value;
    const key = document.getElementById("sort").value;
    let list = search(movies, keyword);
    if (type !== "all") {
        list = list.filter(m => m.type === type);
    }
    return sortBy(list, key, key !== "title");
}

function refresh() {
    renderCards(getView());
}
document.getElementById("q").addEventListener("input", refresh);
document.getElementById("sort").addEventListener("change", refresh);
document.getElementById("typeFilter").addEventListener("change", refresh);
refresh();

// 찜한 제목 배열을 브라우저에 저장하고 불러오기
// (교재에 없는 문법: localStorage, JSON)
const liked = JSON.parse(localStorage.getItem("liked") || "[]");
function saveLiked() {
    localStorage.setItem("liked", JSON.stringify(liked));
}

// 보드 하나에만 등록 : ♥이면 찜 토글(이벤트 위임)
document.querySelector(".board").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const title = card.getAttribute("data-title");
    if (e.target.closest(".like")) {
        const i = liked.indexOf(title);
        if (i === -1) {
            liked.push(title);
        } else {
            liked.splice(i, 1);
        }
        saveLiked();
        refresh();
        return;
    }
    openDetail(title);
});
document.querySelector("closeDetail").addEventListener("click", () => {
    dialog.close();
});

// openDetail : 제목 => 상세 대화상자를 채워서 열기(반환값 없음)
function openDetail(title){
    const movie = movies.find(m => m.title === title);
    if (!movie) return;
    document.getElementById("detailBody").innerHTML = `
        <img src="${posterUrl(movie.poster, "w500")}" alt="${movie.title} 포스터">
        <h2>${movie.title}</h2>
        <p>개봉일 ${movie.date}, 평점 ${movie.rating}</p>
        <p>${movie.overview}</p>`;
    dialog.showModal();
}

// ===== Step 1부터 이 아래에 더합니다(끝낸 TODO 줄은 지움) =====
// TODO Step 1: 맨 아래에서 renderCards(movies);로 카드 10장을 그려 보기
// TODO Step 2: getView(검색 ⇒ 보기 필터 ⇒ 정렬)와 refresh, 리스너 3개(#q input, #sort change, #typeFilter change)
// TODO Step 3: liked와 saveLiked(안내문 5줄), ♥ 버튼과 찜 개수, 보드 클릭 리스너 하나(이벤트 위임)
// TODO Step 4: 0건이면 보드에 .is-empty, openDetail로 <dialog> 채워 열기, 닫기 버튼
// TODO Step 5: 리스너가 모두 맨 아래 한 곳에, 함수마다 "입력 ⇒ 출력" 주석, README.md는 안내문 양식으로