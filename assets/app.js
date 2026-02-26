(function () {

  function getParam(name){
    return new URLSearchParams(window.location.search).get(name);
  }

  const listEl = document.getElementById("list");
  const latestEl = document.getElementById("latest");
  const titleEl = document.getElementById("title");
  const metaEl = document.getElementById("meta");
  const bodyEl = document.getElementById("body");

  if(latestEl){
    const latest = window.POSTS.slice(0,3);
    latestEl.innerHTML = latest.map(p => `
      <a class="item" href="/post.html?id=${p.id}">
        <strong>${p.title}</strong><br>
        <span class="tiny muted">${p.summary}</span>
      </a>
    `).join("");
  }

  if(listEl){
    listEl.innerHTML = window.POSTS.map(p => `
      <a class="item" href="/post.html?id=${p.id}">
        <strong>${p.title}</strong><br>
        <span class="tiny muted">${p.summary}</span>
      </a>
    `).join("");
  }

  const postId = getParam("id");
  if(postId && titleEl){
    const p = window.POSTS.find(x => x.id === postId);
    if(p){
      titleEl.textContent = p.title;
      metaEl.textContent = p.date + " | " + p.cat;
      bodyEl.innerHTML = p.body.map(t => `<p>${t}</p>`).join("");
    }
  }

 // if("serviceWorker" in navigator){
//   navigator.serviceWorker.register("/pwa/sw.js");
// }


})();
