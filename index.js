import{a as c,S as p,i as l}from"./assets/vendor-CucEYOFD.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function o(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(e){if(e.ep)return;e.ep=!0;const r=o(e);fetch(e.href,r)}})();const m="56458630-d01f51161f93b41d033a282d5",u="https://pixabay.com/api/";c.defaults.baseURL=u;function g(s){const t={key:m,q:s,image_type:"photo",orientation:"horizontal",safesearch:!0,per_page:15};return c.get(u,{params:t}).then(({data:o})=>o)}const i={formEl:document.querySelector(".form"),galleryEl:document.querySelector(".gallery"),loader:document.querySelector(".loader")},y=new p(".gallery a",{captions:!0,captionsData:"alt",captionDelay:250});function h(s){const t=s.map(({webformatURL:o,largeImageURL:n,tags:e,likes:r,views:a,comments:d,downloads:f})=>`<li class="gallery-item">
        <a class="gallery-link" href="${n}">
          <img
            class="gallery-image"
            src="${o}"
            alt="${e}"
            loading="lazy"
          />
        </a>
        <div class="info-box">
          <p>
            <b>Likes:</b> ${r}
          </p>
          <p>
            <b>Views:</b> ${a}
          </p>
          <p>
            <b>Comments:</b> ${d}
          </p>
          <p>
            <b>Downloads:</b> ${f}
          </p>
        </div>
      </li>`).join("");i.galleryEl.insertAdjacentHTML("beforeend",t),y.refresh()}function b(){i.galleryEl.innerHTML=""}function L(){i.loader.classList.add("is-hidden")}function E(){i.loader.classList.remove("is-hidden")}i.formEl.addEventListener("submit",s=>{s.preventDefault();const t=s.currentTarget.elements["search-text"].value.trim();if(t===""){l.error({message:"error"});return}b(),E(),g(t).then(o=>{if(o.hits.length===0){l.warning({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}h(o.hits)}).catch(o=>{l.error({title:"Error"})}).finally(()=>{L(),i.formEl.reset()})});
//# sourceMappingURL=index.js.map
