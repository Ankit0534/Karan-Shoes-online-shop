const grid=document.getElementById("product-grid");
const phone="919479477947";
const money=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
function renderProducts(category="all"){
 const shown=category==="all"?products:products.filter(p=>p.category===category.trim());
 grid.innerHTML=shown.map(p=>`<article class="product-card" data-id="${p.id}">
  <div class="product-image"><span class="product-badge">${p.badge}</span><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
  <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><a class="enquire" href="https://wa.me/${phone}?text=${encodeURIComponent("Hello Karan Shoes, I am interested in "+p.name+". Please confirm size, availability and current price.")}" target="_blank" rel="noopener">ENQUIRE ↗</a></div></div>
 </article>`).join("");
}
document.getElementById("filters").addEventListener("click",e=>{
 const button=e.target.closest("button[data-category]");if(!button)return;
 document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));button.classList.add("active");renderProducts(button.dataset.category);
});
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".desktop-nav");
menu.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.addEventListener("mousemove",e=>{const glow=document.querySelector(".cursor-glow");glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px";});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();