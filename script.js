// NexaTech storefront — sample catalogue and browser-based demo interactions.
const products = [
  {id:1,name:"MacBook Pro 14",category:"Laptops",price:389000,oldPrice:425000,badge:"BEST SELLER",rating:4.9,reviews:28,image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=85",description:"A powerful, slim everyday laptop designed for productivity, creative work and life on the move.",specs:"14” display · 16GB RAM · 512GB SSD"},
  {id:2,name:"Acer Gaming Laptop X",category:"Laptops",price:529000,oldPrice:565000,badge:"HOT DEAL",rating:4.8,reviews:19,image:"https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=85",description:"High-refresh performance and serious graphics power for competitive gaming and demanding workloads.",specs:"15.6” 144Hz · 16GB RAM · RTX graphics"},
  {id:3,name:"GeForce RTX Graphics",category:"Components",price:245000,oldPrice:null,badge:"POPULAR",rating:4.9,reviews:34,image:"https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=800&q=85",description:"Bring your custom PC build to life with smooth gaming visuals and accelerated creative performance.",specs:"Dedicated GPU · Dual-fan cooling · PCIe"},
  {id:4,name:"Phantom Keyboard",category:"Accessories",price:24500,oldPrice:28900,badge:"SAVE 15%",rating:4.7,reviews:42,image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=85",description:"A responsive mechanical-style keyboard with vibrant Back lighting and a clean desk aesthetic.",specs:"Backlighting · Wireless connection · Full-size layout"},
  {id:5,name:"Pulse Wireless Headset",category:"Gaming",price:18900,oldPrice:null,badge:"NEW",rating:4.6,reviews:16,image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=85",description:"Get immersed in every detail with comfortable over-ear design and clear, balanced audio.",specs:"Over-ear · Wireless-ready design · Built-in mic"},
  {id:6,name:"Precision Wireless Mouse",category:"Accessories",price:8900,oldPrice:10500,badge:"SAVE 15%",rating:4.8,reviews:31,image:"https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=85",description:"A comfortable precision mouse built for responsive everyday work and smooth navigation.",specs:"Ergonomic shape · Wireless · Adjustable DPI"},
  {id:7,name:"Full Mac Setup",category:"Components",price:119000,oldPrice:null,badge:"FEATURED",rating:4.8,reviews:23,image:"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=85",description:"Create a premium workspace with this elegant Mac-inspired setup, featuring a sleek monitor, minimalist design and a clean, modern desktop experience.",specs:"27-inch display · Slim bezels · Thunderbolt"},
  {id:8,name:"Studio ANC Headphones",category:"Accessories",price:32900,oldPrice:36900,badge:"LIMITED OFFER",rating:4.7,reviews:27,image:"https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=85",description:"Settle into your music, calls and focused work with a comfortable premium listening experience.",specs:"Over-ear · Noise isolation · Foldable design"}
];

const money = value => "Rs. " + Number(value).toLocaleString("en-LK");
const readStore = key => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } };
let cart = readStore("nexatech-cart");
let wishlist = readStore("nexatech-wishlist");
let activeFilter = "All";
let searchTerm = "";
let toastTimer;

const $ = id => document.getElementById(id);
const save = () => { localStorage.setItem("nexatech-cart",JSON.stringify(cart)); localStorage.setItem("nexatech-wishlist",JSON.stringify(wishlist)); };
function showToast(message){const toast=$("toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2300);}
function filteredProducts(){
  let list=products.filter(p=>(activeFilter==="All"||p.category===activeFilter)&&(`${p.name} ${p.category} ${p.description}`).toLowerCase().includes(searchTerm));
  const sort=$("sortSelect").value;
  if(sort==="price-low")list.sort((a,b)=>a.price-b.price);
  if(sort==="price-high")list.sort((a,b)=>b.price-a.price);
  if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
  return list;
}
function renderProducts(){
  const list=filteredProducts();$("productCount").textContent=`Showing ${list.length} product${list.length===1?"":"s"}`;
  $("emptyState").classList.toggle("hidden",list.length>0);
  $("productGrid").innerHTML=list.map(p=>`<article class="product-card">
    <div class="product-image" data-view="${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-badge">${p.badge}</span>
    <button class="wish-btn ${wishlist.includes(p.id)?"active":""}" data-wish="${p.id}" aria-label="Toggle ${p.name} wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button></div>
    <div class="product-info"><div class="product-category">${p.category}</div><h3 class="product-name" data-view="${p.id}">${p.name}</h3>
    <div class="product-rating">★★★★★ <span>${p.rating} (${p.reviews})</span></div>
    <div class="product-bottom"><div><span class="price">${money(p.price)}</span>${p.oldPrice?`<span class="old-price">${money(p.oldPrice)}</span>`:""}</div><button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to cart">+</button></div></div></article>`).join("");
}
function updateCounts(){
  $("cartCount").textContent=cart.reduce((sum,item)=>sum+item.qty,0);
  $("wishlistCount").textContent=wishlist.length;
  $("drawerCartCount").textContent=`(${cart.reduce((sum,item)=>sum+item.qty,0)})`;
}
function renderCart(){
  updateCounts();
  if(!cart.length){$("cartItems").innerHTML='<div class="cart-empty"><span>▱</span><b>Your cart is waiting</b><p>Add something you love to get started.</p></div>';$("cartSubtotal").textContent=money(0);return;}
  $("cartItems").innerHTML=cart.map(item=>{const p=products.find(x=>x.id===item.id);if(!p)return "";return `<div class="cart-row"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><small>${money(p.price)}</small><div class="qty-control"><button data-qty="${p.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-change="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${p.id}" aria-label="Remove ${p.name}">×</button></div>`;}).join("");
  $("cartSubtotal").textContent=money(cart.reduce((sum,item)=>{const p=products.find(x=>x.id===item.id);return sum+(p?p.price*item.qty:0);},0));
}
function addToCart(id){const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});save();renderCart();showToast("Added to your cart");}
function toggleWishlist(id){wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];save();renderProducts();updateCounts();showToast(wishlist.includes(id)?"Added to wishlist":"Removed from wishlist");}
function openCart(){$("overlay").classList.add("open");$("cartDrawer").classList.add("open");$("cartDrawer").setAttribute("aria-hidden","false");renderCart();}
function closeCart(){$("overlay").classList.remove("open");$("cartDrawer").classList.remove("open");$("cartDrawer").setAttribute("aria-hidden","true");}
function openProduct(id){const p=products.find(x=>x.id===id);if(!p)return;$("modalContent").innerHTML=`<div class="modal-product"><img src="${p.image}" alt="${p.name}"><div><div class="product-category">${p.category} / NEXATECH COLLECTION</div><h2 id="modalTitle">${p.name}</h2><div class="product-rating">★★★★★ <span>${p.rating} · ${p.reviews} reviews</span></div><div class="price">${money(p.price)} ${p.oldPrice?`<span class="old-price">${money(p.oldPrice)}</span>`:""}</div><p>${p.description}</p><p><b>Highlights</b><br>${p.specs}</p><button class="btn btn-primary" data-modal-add="${p.id}">Add to cart <span>→</span></button></div></div>`;$("modalBackdrop").classList.add("open");}
function closeModal(){$("modalBackdrop").classList.remove("open");}
function setFilter(category){activeFilter=category;$("filterPills").querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.filter===category));renderProducts();$("products").scrollIntoView({behavior:"smooth"});}

$("productGrid").addEventListener("click",e=>{const wish=e.target.closest("[data-wish]");const add=e.target.closest("[data-add]");const view=e.target.closest("[data-view]");if(wish){e.stopPropagation();toggleWishlist(Number(wish.dataset.wish));}else if(add){addToCart(Number(add.dataset.add));}else if(view){openProduct(Number(view.dataset.view));}});
$("filterPills").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(b)setFilter(b.dataset.filter);});
document.querySelectorAll("[data-category],[data-nav-category]").forEach(el=>el.addEventListener("click",()=>setFilter(el.dataset.category||el.dataset.navCategory)));
$("sortSelect").addEventListener("change",renderProducts);
$("searchForm").addEventListener("submit",e=>{e.preventDefault();searchTerm=$("searchInput").value.trim().toLowerCase();renderProducts();$("products").scrollIntoView({behavior:"smooth"});});
$("clearFilters").addEventListener("click",()=>{searchTerm="";$("searchInput").value="";$("sortSelect").value="featured";setFilter("All");});
$("cartHeader").addEventListener("click",openCart);$("closeCart").addEventListener("click",closeCart);$("continueShopping").addEventListener("click",closeCart);$("overlay").addEventListener("click",closeCart);
$("cartItems").addEventListener("click",e=>{const qty=e.target.closest("[data-qty]");const remove=e.target.closest("[data-remove]");if(qty){const id=Number(qty.dataset.qty),item=cart.find(x=>x.id===id);if(item){item.qty+=Number(qty.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x.id!==id);}}if(remove)cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));save();renderCart();});
$("wishlistHeader").addEventListener("click",()=>{activeFilter="All";searchTerm="";$("searchInput").value="";$("filterPills").querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.filter==="All"));const ids=new Set(wishlist);const list=products.filter(p=>ids.has(p.id));$("productCount").textContent=`Your wishlist · ${list.length} item${list.length===1?"":"s"}`;$("emptyState").classList.toggle("hidden",list.length>0);$("productGrid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-image" data-view="${p.id}"><img src="${p.image}" alt="${p.name}"><button class="wish-btn active" data-wish="${p.id}">♥</button></div><div class="product-info"><div class="product-category">${p.category}</div><h3 class="product-name" data-view="${p.id}">${p.name}</h3><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}">+</button></div></div></article>`).join("");$("products").scrollIntoView({behavior:"smooth"});});
$("closeModal").addEventListener("click",closeModal);$("modalBackdrop").addEventListener("click",e=>{if(e.target===$("modalBackdrop"))closeModal();});
$("modalContent").addEventListener("click",e=>{const b=e.target.closest("[data-modal-add]");if(b){addToCart(Number(b.dataset.modalAdd));closeModal();}});
$("checkoutBtn").addEventListener("click",()=>{if(!cart.length){showToast("Your cart is empty");return;}showToast("Demo checkout — connect a backend to accept orders");});
$("newsletterForm").addEventListener("submit",e=>{e.preventDefault();showToast("Thanks for subscribing! (Demo form)");e.target.reset();});
$("menuToggle").addEventListener("click",()=>$("navBar").classList.toggle("open"));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();closeModal();}});
$("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
