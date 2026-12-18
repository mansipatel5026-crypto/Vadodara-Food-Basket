const products = [
 {id:1,name:"Gujarati Khaman",category:"Snacks",price:90,old:110,unit:"250 g",tag:"Bestseller",desc:"Soft, fluffy and perfectly seasoned.",image:"https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=650&q=80"},
 {id:2,name:"Punjabi Samosa",category:"Snacks",price:80,old:100,unit:"4 pieces",tag:"Popular",desc:"Crispy pastry with a spiced potato filling.",image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=650&q=80"},
 {id:3,name:"Classic Motichoor Ladoo",category:"Sweets",price:220,old:250,unit:"500 g",tag:"Festive pick",desc:"A traditional melt-in-the-mouth favourite.",image:"https://images.unsplash.com/photo-1605197584235-9c2b3a2c6f5a?auto=format&fit=crop&w=650&q=80"},
 {id:4,name:"Kaju Katli",category:"Sweets",price:360,old:400,unit:"500 g",tag:"Premium",desc:"Rich cashew sweet for special moments.",image:"https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&w=650&q=80"},
 {id:5,name:"Garam Masala",category:"Spices",price:120,old:145,unit:"100 g",tag:"Kitchen essential",desc:"Aromatic blend for everyday Indian cooking.",image:"https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=650&q=80"},
 {id:6,name:"Turmeric Powder",category:"Spices",price:75,old:90,unit:"200 g",tag:"Everyday pick",desc:"A golden pinch of flavour and colour.",image:"https://images.unsplash.com/photo-1615485500704-8e990f9900f5?auto=format&fit=crop&w=650&q=80"},
 {id:7,name:"Ready-to-Eat Dal Makhani",category:"Ready to Eat",price:150,old:175,unit:"300 g",tag:"Quick meal",desc:"A comforting classic, ready in minutes.",image:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=650&q=80"},
 {id:8,name:"Gujarati Thepla",category:"Ready to Eat",price:110,old:130,unit:"6 pieces",tag:"Vadodara pick",desc:"Homestyle methi thepla for any time.",image:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=650&q=80"}
];
let cart = JSON.parse(localStorage.getItem("vfb-cart") || "[]");
let activeFilter = "All";
let searchTerm = "";
const money = n => "₹" + n.toLocaleString("en-IN");
const productGrid = document.getElementById("productGrid");

function renderProducts(){
 let list = products.filter(p => (activeFilter==="All" || p.category===activeFilter) && (p.name+" "+p.category+" "+p.desc).toLowerCase().includes(searchTerm));
 const sort = document.getElementById("sortSelect").value;
 if(sort==="low") list.sort((a,b)=>a.price-b.price);
 if(sort==="high") list.sort((a,b)=>b.price-a.price);
 productGrid.innerHTML = list.map(p=>`<article class="product-card">
   <div class="product-img"><img src="${p.image}" alt="${p.name} - ${p.category} available online in Vadodara" loading="lazy"><span class="tag">${p.tag}</span></div>
   <div class="product-info"><span class="product-category">${p.category} · ${p.unit}</span><h3>${p.name}</h3><p class="product-desc">${p.desc}</p>
   <div class="product-bottom"><span class="price">${money(p.price)}<small>${money(p.old)}</small></span><button class="add-btn" data-add="${p.id}">+ Add</button></div></div></article>`).join("");
 document.getElementById("noResults").hidden = list.length!==0;
}
function saveCart(){localStorage.setItem("vfb-cart",JSON.stringify(cart));renderCart();}
function addToCart(id){const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});saveCart();}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();}
function cartTotal(){return cart.reduce((sum,item)=>sum+products.find(p=>p.id===item.id).price*item.qty,0);}
function renderCart(){
 const count=cart.reduce((s,i)=>s+i.qty,0);
 document.getElementById("cartCount").textContent=count;
 document.getElementById("drawerCount").textContent=`(${count})`;
 document.getElementById("subtotal").textContent=money(cartTotal());
 document.getElementById("checkoutTotal").textContent=money(cartTotal());
 document.getElementById("checkoutBtn").disabled=count===0;
 document.getElementById("cartItems").innerHTML=cart.length?cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<div class="cart-row"><img src="${p.image}" alt=""><div><b>${p.name}</b><small>${money(p.price)} · ${p.unit}</small><div class="qty-controls"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div><span class="line-price">${money(p.price*item.qty)}</span></div>`}).join(""):`<div class="empty-cart">🛍️<b>Your cart is waiting</b><span>Add something delicious!</span></div>`;
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("overlay").classList.add("show");}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("overlay").classList.remove("show");}
productGrid.addEventListener("click",e=>{const btn=e.target.closest("[data-add]");if(btn){addToCart(Number(btn.dataset.add));btn.textContent="Added ✓";setTimeout(()=>btn.textContent="+ Add",900);}});
document.getElementById("cartItems").addEventListener("click",e=>{const btn=e.target.closest("[data-qty]");if(btn)changeQty(Number(btn.dataset.qty),Number(btn.dataset.delta));});
document.getElementById("filterTabs").addEventListener("click",e=>{const btn=e.target.closest("[data-filter]");if(!btn)return;activeFilter=btn.dataset.filter;document.querySelectorAll("#filterTabs button").forEach(b=>b.classList.toggle("active",b===btn));renderProducts();});
document.querySelectorAll(".category-card").forEach(btn=>btn.addEventListener("click",()=>{activeFilter=btn.dataset.category;document.querySelectorAll("#filterTabs button").forEach(b=>b.classList.toggle("active",b.dataset.filter===activeFilter));renderProducts();document.getElementById("shop").scrollIntoView({behavior:"smooth"});}));
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.getElementById("searchToggle").addEventListener("click",()=>{document.getElementById("searchBar").classList.toggle("open");document.getElementById("searchInput").focus();});
document.getElementById("searchInput").addEventListener("input",e=>{searchTerm=e.target.value.toLowerCase().trim();activeFilter="All";document.querySelectorAll("#filterTabs button").forEach(b=>b.classList.toggle("active",b.dataset.filter==="All"));renderProducts();});
document.getElementById("searchClear").addEventListener("click",()=>{document.getElementById("searchInput").value="";searchTerm="";renderProducts();});
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("checkoutBtn").addEventListener("click",()=>{closeCart();document.getElementById("checkoutModal").classList.add("open");});
document.getElementById("modalClose").addEventListener("click",()=>document.getElementById("checkoutModal").classList.remove("open"));
document.getElementById("checkoutModal").addEventListener("click",e=>{if(e.target.id==="checkoutModal")e.currentTarget.classList.remove("open");});
document.getElementById("checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();
 const name=document.getElementById("customerName").value.trim();
 const orderId="VFB"+Math.floor(10000+Math.random()*90000);
 document.getElementById("orderSuccess").hidden=false;
 document.getElementById("orderSuccess").innerHTML=`<b>🎉 Demo order created!</b>Thank you, ${name}. Your sample order ID is <strong>${orderId}</strong> and the cart total is ${money(cartTotal())}. This is only a website demonstration; no real order or payment was made.`;
 e.target.hidden=true;
 cart=[];saveCart();
});
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletterMessage").textContent="Thanks for subscribing! (Demo only — no email was sent.)";e.target.reset();});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mobileNav").classList.toggle("open"));
document.querySelectorAll("#mobileNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mobileNav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
