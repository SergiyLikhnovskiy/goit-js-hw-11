import{a as d,S as f,i as l}from"./assets/vendor-BGqwtSVv.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const r of e)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function o(e){const r={};return e.integrity&&(r.integrity=e.integrity),e.referrerPolicy&&(r.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?r.credentials="include":e.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(e){if(e.ep)return;e.ep=!0;const r=o(e);fetch(e.href,r)}})();const p="56458630-d01f51161f93b41d033a282d5",m="https://pixabay.com/api/";function g(i){const t={key:p,q:i,image_type:"photo",orientation:"horizontal",safesearch:!0,per_page:15};return d.get(m,{params:t}).then(({data:o})=>o)}const s={formEl:document.querySelector(".form"),galleryEl:document.querySelector(".gallery"),loader:document.querySelector(".loader")},y=new f(".gallery a",{captions:!0,captionsData:"alt",captionDelay:250});function h(i){const t=i.map(({webformatURL:o,largeImageURL:n,tags:e,likes:r,views:a,comments:c,downloads:u})=>`<li class="gallery-item">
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
            <b>Comments:</b> ${c}
          </p>
          <p>
            <b>Downloads:</b> ${u}
          </p>
        </div>
      </li>`).join("");s.galleryEl.insertAdjacentHTML("beforeend",t),y.refresh()}function b(){s.galleryEl.innerHTML=""}function L(){s.loader.classList.add("is-hidden")}function E(){s.loader.classList.remove("is-hidden")}s.formEl.addEventListener("submit",i=>{i.preventDefault();const t=i.currentTarget.elements["search-text"].value.trim();if(t===""){l.error({message:"error"});return}b(),E(),g(t).then(o=>{if(o.hits.length===0){l.warning({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}h(o.hits)}).catch(o=>{l.error({title:"Error"})}).finally(()=>{L(),s.formEl.reset()})});
//# sourceMappingURL=index.js.map
