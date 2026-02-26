(function () {
  function getParam(name){
    return new URLSearchParams(window.location.search).get(name);
  }

  const listEl = document.getElementById("list");
  const latestEl = document.getElementById("latest");
  const titleEl = document.getElementById("title");
  const metaEl = document.getElementById("meta");
  const bodyEl = document.getElementById("body");

  if (latestEl && window.POSTS) {
    const latest = window.POSTS.slice(0, 5);
    latestEl.innerHTML = latest.map(p => `
      <a class="item" href="post.html?id=${encodeURIComponent(p.id)}">
        <div class="it-title">${escapeHtml(p.title)}</div>
        <div class="tiny muted">${escapeHtml(p.cat)} · ${escapeHtml(p.date)}</div>
        <div class="tiny">${escapeHtml(p.summary)}</div>
      </a>
    `).join("");
  }

  if (listEl && window.POSTS) {
    listEl.innerHTML = window.POSTS.map(p => `
      <a class="item" href="post.html?id=${encodeURIComponent(p.id)}">
        <div class="it-title">${escapeHtml(p.title)}</div>
        <div class="tiny muted">${escapeHtml(p.cat)} · ${escapeHtml(p.date)}</div>
        <div class="tiny">${escapeHtml(p.summary)}</div>
      </a>
    `).join("");
  }

  const postId = getParam("id");
  if (postId && titleEl && metaEl && bodyEl && window.POSTS) {
    const p = window.POSTS.find(x => x.id === postId);
    if (!p) {
      titleEl.textContent = "글을 찾을 수 없습니다.";
      metaEl.textContent = "";
      bodyEl.innerHTML = "<p>목록으로 돌아가 다시 선택해 주세요.</p>";
      return;
    }
    document.title = `${p.title} | VentureFreeSet`;
    titleEl.textContent = p.title;
    metaEl.textContent = `${p.cat} · ${p.date}`;
    bodyEl.innerHTML = (p.body || []).map(t => `<p>${escapeHtml(t)}</p>`).join("");
  }

  // PWA(서비스워커) 캐시 문제 방지용: 일단 꺼둡니다.
  // 나중에 사이트 안정화/애드센스 승인 후 다시 켜도 됩니다.
  // if ("serviceWorker" in navigator) {
  //   navigator.serviceWorker.register("pwa/sw.js");
  // }

  function escapeHtml(s) {
    return String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
})();
