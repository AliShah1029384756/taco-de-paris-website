const copy = {
 es:{openLine:"ABIERTO TODOS LOS DÍAS · 15:00 — 07:00",takeawayLine:"RECOGIDA Y DELIVERY",navHome:"Inicio",navMenu:"Menú",navService:"Servicio",navContact:"Contacto",orderNow:"Pedir ahora",heroEyebrow:"EL SABOR QUE TE MUEVE · MÁLAGA",heroDesc:"Una mezcla irresistible de sabor, carácter y buen rollo. Tus favoritos, preparados al momento.",exploreMenu:"Explorar menú",whatsappOrder:"Pedir por WhatsApp",halalNote:"Opciones halal",lateHours:"Abierto hasta tarde",stripText:"TU ANTOJO. NUESTRA ESPECIALIDAD.",menuEyebrow:"DESCUBRE NUESTROS SABORES",menuTitle:"EL MENÚ.",menuIntro:"De un clásico kebab a nuestros French Tacos. Encuentra tu próximo favorito.",tacosCaption:"Intensos. Cremosos. Inolvidables.",kebabCaption:"Todo el sabor en cada bocado.",pizzaCaption:"Recién hechas para disfrutar.",menuComing:"Estamos preparando nuestra carta digital completa.",menuNext:"La carta completa, muy pronto.",serviceEyebrow:"FÁCIL, RÁPIDO Y DELICIOSO",serviceTitle:"TU COMIDA.<br><em>A TU MANERA.</em>",serviceDesc:"Disfruta de TACO DE PARIS donde quieras. Pasa a recoger tu pedido o te lo llevamos a casa.",startOrder:"Empieza tu pedido",takeawayTitle:"Takeaway",takeawayDesc:"Haz tu pedido y recógelo en el local.",deliveryTitle:"Delivery",deliveryDesc:"Entrega disponible en un radio de 3 km. Pedido mínimo: 10 €.",hoursTitle:"Horario amplio",hoursDesc:"Todos los días, de 15:00 a 07:00 del día siguiente.",placeEyebrow:"ASÍ ES NUESTRO LOCAL",placeTitle:"CERCA DE TI.<br><em>HECHO CON SABOR.</em>",placeDesc:"Un pequeño local de comida para llevar en Málaga, donde preparamos tus favoritos para recoger o recibir en casa.",placeCaption:"RECOGIDA Y DELIVERY · MÁLAGA",contactEyebrow:"VEN A POR TU FAVORITO",contactTitle:"NOS VEMOS<br><em>EN MÁLAGA.</em>",findUs:"ENCUÉNTRANOS",pickupOnly:"Takeaway & delivery · Sin servicio de mesa",callOrMessage:"LLÁMANOS / WHATSAPP",orderQuestions:"Pedidos y consultas",payment:"PAGO",paymentNote:"Efectivo y tarjeta"},
 en:{openLine:"OPEN EVERY DAY · 3 PM — 7 AM",takeawayLine:"TAKEAWAY & DELIVERY",navHome:"Home",navMenu:"Menu",navService:"Service",navContact:"Contact",orderNow:"Order now",heroEyebrow:"THE FLAVOUR THAT MOVES YOU · MÁLAGA",heroDesc:"An irresistible mix of flavour, character and good vibes. Your favourites, freshly prepared.",exploreMenu:"Explore menu",whatsappOrder:"Order on WhatsApp",halalNote:"Halal options",lateHours:"Open late",stripText:"YOUR CRAVING. OUR SPECIALITY.",menuEyebrow:"DISCOVER OUR FLAVOURS",menuTitle:"THE MENU.",menuIntro:"From a classic kebab to our French Tacos. Find your next favourite.",tacosCaption:"Bold. Creamy. Unforgettable.",kebabCaption:"Full of flavour in every bite.",pizzaCaption:"Freshly made to enjoy.",menuComing:"We're preparing our complete digital menu.",menuNext:"The full menu is coming soon.",serviceEyebrow:"EASY, QUICK & DELICIOUS",serviceTitle:"YOUR FOOD.<br><em>YOUR WAY.</em>",serviceDesc:"Enjoy TACO DE PARIS wherever you are. Collect your order or have it delivered to your door.",startOrder:"Start your order",takeawayTitle:"Takeaway",takeawayDesc:"Place your order and collect it at the restaurant.",deliveryTitle:"Delivery",deliveryDesc:"Delivery available within a 3 km radius. Minimum order: €10.",hoursTitle:"Late opening hours",hoursDesc:"Every day, 3 PM to 7 AM the following day.",placeEyebrow:"A LOOK INSIDE OUR SHOP",placeTitle:"MADE FRESH.<br><em>RIGHT HERE.</em>",placeDesc:"A small takeaway shop in Málaga, preparing your favourites for collection or delivery to your door.",placeCaption:"TAKEAWAY & DELIVERY · MÁLAGA",contactEyebrow:"COME GET YOUR FAVOURITE",contactTitle:"SEE YOU<br><em>IN MÁLAGA.</em>",findUs:"FIND US",pickupOnly:"Takeaway & delivery · No dine-in service",callOrMessage:"CALL / WHATSAPP",orderQuestions:"Orders and enquiries",payment:"PAYMENT",paymentNote:"Cash and card"}
};
function setLanguage(lang){const dict=copy[lang]||copy.es;document.documentElement.lang=lang;document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(dict[key]!==undefined)el.innerHTML=dict[key]});document.querySelectorAll(".lang-btn").forEach(btn=>{const active=btn.dataset.lang===lang;btn.classList.toggle("active",active);btn.setAttribute("aria-pressed",String(active))});try{localStorage.setItem("taco-paris-language",lang)}catch(e){}}
document.querySelectorAll(".lang-btn").forEach(btn=>btn.addEventListener("click",()=>setLanguage(btn.dataset.lang)));
const toggle=document.querySelector(".mobile-menu-toggle");toggle?.addEventListener("click",()=>{const header=document.querySelector(".site-header");const open=header.classList.toggle("menu-open");toggle.setAttribute("aria-expanded",String(open))});
document.querySelectorAll(".desktop-nav a").forEach(link=>link.addEventListener("click",()=>{document.querySelector(".site-header").classList.remove("menu-open");toggle?.setAttribute("aria-expanded","false")}));
document.getElementById("year").textContent=new Date().getFullYear();
let saved="es";try{saved=localStorage.getItem("taco-paris-language")||"es"}catch(e){}setLanguage(saved);
const menuData=[
{ id:"kebab",es:"DONER KEBAB",en:"DONER KEBAB",items:[
["Rollo Kebab","6"],["Lahmacon Especial","8"],["Pita Kebab","6"],["French Taco","8"],["Hamburguesa","6"],["Kebab Box","7"],["Kebab Gratinadas","9"],["Campero","6"],["Sultan","10"],["HotDog","5"],["Patata","3"],["Patata Nuggets","7"]]},
{ id:"menu",es:"MENÚ",en:"MEALS",items:[
["Rollo Kebab","8.50"],["Rollo Kebab XL","12"],["Lahmacon Especial","11"],["Pita Kebab o Falafel","8","Pita Kebab or Falafel"],["Hamburguesa","8"],["Hot Dog","8"],["Kebab Box","9"],["Plato Sultan","11"],["Patatas Gratinadas","11"],["Pizza con Patatas o Bebida","10","Pizza with fries or a drink"],["Menú infantil","8.50","Kids' menu"],["French Taco","11"],["Campero","9"]]},
{ id:"vegetables",es:"VEGETALES",en:"SALADS & MORE",items:[
["Rollo o Pita Falafel","6","Falafel roll or pita"],["Plato Falafel","10","Falafel plate"],["Ensalada Griega","8","Greek salad"],["Ensalada Pollo","8","Chicken salad"],["Ensalada Atún","8","Tuna salad"]]},
{ id:"platos",es:"PLATOS",en:"PLATES",items:[
["Plato Pichuga de pollo","12","Chicken breast plate"],["Plato brocheta","12","Skewer plate"],["Plato alitas","12","Wings plate"],["Plato kofte","12","Kofte plate"]]},
{ id:"tacos",es:"TACOS",en:"TACOS",items:[
["PARIS","8","Patatas fritas, pollo marinado, cheddar, salsa de queso (salsa a elegir)","French fries, marinated chicken, cheddar, cheese sauce (choice of sauce)"],
["LYON","8","Patatas fritas, ternera, cheddar, salsa de queso (salsa a elegir)","French fries, beef, cheddar, cheese sauce (choice of sauce)"],
["TOULOUSE","10","Patatas fritas, ternera, pollo, cheddar, salsa de queso (salsa a elegir)","French fries, beef, chicken, cheddar, cheese sauce (choice of sauce)"],
["CASA","8","Patatas fritas, pollo kebab, cheddar, salsa de queso (salsa a elegir)","French fries, kebab chicken, cheddar, cheese sauce (choice of sauce)"],
["POLLO CRUJIENTE","10","Patatas fritas, pollo crujiente, cheddar, salsa de queso (salsa a elegir)","French fries, crispy chicken, cheddar, cheese sauce (choice of sauce)"],
["TENDER DE POLLO","10","Patatas fritas, tender de pollo, cheddar, salsa de queso (salsa a elegir)","French fries, chicken tender, cheddar, cheese sauce (choice of sauce)"],
["MONSTRUO","11","Patatas fritas, ternera, pollo marinado, pollo crujiente, kebab, cheddar, salsa de queso (salsa a elegir)","French fries, beef, marinated chicken, crispy chicken, kebab, cheddar, cheese sauce (choice of sauce)"],
["ROYAL","10","Patatas fritas, ternera, pollo marinado, pollo kebab, cheddar, salsa de queso (salsa a elegir)","French fries, beef, marinated chicken, kebab chicken, cheddar, cheese sauce (choice of sauce)"],
["KEBAB","8","Patatas fritas, kebab, cheddar, salsa de queso (salsa a elegir)","French fries, kebab, cheddar, cheese sauce (choice of sauce)"],
["TACO BOX","10","Patatas fritas, kebab crujiente, cheddar, salsa de queso (salsa a elegir)","French fries, crispy kebab, cheddar, cheese sauce (choice of sauce)"],
["TACO VEGETAL","9","Patata, falafel, cheddar, ensalada, salsa de queso (salsa a elegir)","Potato, falafel, cheddar, salad, cheese sauce (choice of sauce)"]]},
{ id:"pizzas",es:"PIZZAS",en:"PIZZAS",items:[
["TROZO DE PIZZA","3.5","Porción de pizza","Pizza slice"],
["MARGARITA","7","Con queso, salsa tomate y orégano","With cheese, tomato sauce and oregano"],
["VEGETAL","8","Queso, champiñones, pimiento, tomate, aceitunas y maíz","Cheese, mushrooms, peppers, tomato, olives and corn"],
["POLLO","9","Queso, pollo, cebolla, pimientos, champiñones","Cheese, chicken, onion, peppers, mushrooms"],
["KEBAB","9","Con queso, salsa tomate y pollo o ternera","With cheese, tomato sauce and chicken or beef"],
["SALMÓN","8","Queso, salmón ahumado, pimientos, cebolla, champiñones","Cheese, smoked salmon, peppers, onion, mushrooms"],
["AL TONNO","9","Queso, atún, cebolla, champiñones","Cheese, tuna, onion, mushrooms"],
["MARINERA","10","Queso, atún, salmón, gambas, aceitunas","Cheese, tuna, salmon, prawns, olives"],
["SALAMI","9","Queso, salami, pimiento, aceitunas","Cheese, salami, peppers, olives"],
["PEPERONI","9","Queso, peperoni, champiñones","Cheese, peperoni, mushrooms"],
["JAMÓN Y QUESO","9","Queso y jamón","Cheese and ham"],
["PROSCIUTTO","10","Queso, jamón york, champiñones, tomate, queso feta","Cheese, york ham, mushrooms, tomato, feta cheese"],
["4 QUESOS","9","4 quesos","4 cheese"],
["ROQUEFORT","10","Queso, jamón york, champiñones, cebolla, pimiento, Roquefort","Cheese, ham york, mushrooms, onion, peppers, Roquefort cheese"],
["HAWAI","9","Queso, jamón york, piña, Roquefort","Cheese, york ham, pineapple, Roquefort cheese"],
["BARBACOA","10","Queso, jamón york, pollo, ternera","Cheese, york ham, chicken, beef"],
["BELLA NAPOLI","10","Queso, peperoni, pollo, champiñones","Cheese, peperoni, chicken, mushrooms"],
["MEXICANA","10","Queso, ternera, cebolla, jalapeño, peperoni, tomate","Cheese, beef, onion, jalapeño pepper, peperoni, tomato"],
["TIKKA","10","Queso, pollo marinado, cebolla, pimiento","Cheese, marinated chicken, onion, peppers"],
["JAMÓN Y POLLO","9","Queso, jamón y pollo","Cheese, ham and chicken"]]}
];
const menuLabels={es:{browse:"ELIGE TU CATEGORÍA",prices:"PRECIOS EN EUROS · IVA INCLUIDO",items:"PRODUCTOS",upgrade:"HAZLOS MENU +3€ | L +2€ · XL +3€ · XXL +4€",upgradeNote:"Consulta en el restaurante las opciones de tamaño y menú."},en:{browse:"CHOOSE A CATEGORY",prices:"PRICES IN EUROS · VAT INCLUDED",items:"ITEMS",upgrade:"MAKE IT A MEAL +€3 | L +€2 · XL +€3 · XXL +€4",upgradeNote:"Ask the restaurant about available meal and size options."}};
const menuPhotos={
 kebab:"https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=1100&q=85",
 menu:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1100&q=85",
 vegetables:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1100&q=85",
 platos:"https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1100&q=85",
 tacos:"https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=1100&q=85",
 pizzas:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1100&q=85"
};
function renderMenu(lang){
 const tabs=document.getElementById("menu-tabs"),list=document.getElementById("menu-list");if(!tabs||!list)return;
 const labels=menuLabels[lang]||menuLabels.es;
 tabs.innerHTML=menuData.map((c,i)=>'<button class="menu-tab'+(i===0?' active':'')+'" type="button" data-category="'+c.id+'"><span class="tab-number">0'+(i+1)+'</span> '+(lang==="en"?c.en:c.es)+' <span class="tab-count">'+String(c.items.length).padStart(2,"0")+'</span></button>').join("");
 list.innerHTML=menuData.map((c,ci)=>'<section class="menu-category" id="category-'+c.id+'"><div class="menu-category-photo"><img src="'+menuPhotos[c.id]+'" alt="'+(lang==="en"?c.en:c.es)+' food — illustrative photo" loading="'+(ci===0?"eager":"lazy")+'" decoding="async"><span class="menu-photo-label">'+(lang==="en"?"ILLUSTRATIVE PHOTO":"IMAGEN ILUSTRATIVA")+'</span><span class="menu-photo-index">0'+(ci+1)+' / 06</span></div><header class="menu-category-heading"><div class="menu-category-title"><span class="menu-section-number">0'+(ci+1)+'</span><div><p>'+(lang==="en"?"TACO DE PARIS MENU":"CARTA TACO DE PARIS")+'</p><h3>'+(lang==="en"?c.en:c.es)+'</h3></div></div><span class="menu-category-count">'+String(c.items.length).padStart(2,"0")+' '+labels.items+'</span></header><div class="menu-items">'+c.items.map(item=>'<article class="menu-item"><div class="menu-item-top"><h4>'+item[0]+'</h4><span class="menu-price"><i></i>'+(lang==="en"?"€":"")+(item[1])+(lang==="en"?"":"€")+'</span></div>'+(item[2]?'<p class="menu-description">'+(lang==="en"?(item[3]||item[2]):item[2])+(item[3]?'<span class="english">'+(lang==="en"?item[2]:item[3])+'</span>':'')+'</p>':'')+'</article>').join("")+'</div></section>').join("")+'<p class="menu-bottom-note"><strong>'+labels.upgrade+'</strong><br>'+labels.upgradeNote+'</p>';
 tabs.querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>{tabs.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b===btn));document.getElementById("category-"+btn.dataset.category)?.scrollIntoView({behavior:"smooth",block:"start"})}));
}
const originalSetLanguage=setLanguage;setLanguage=function(lang){originalSetLanguage(lang);renderMenu(lang);const b=document.querySelector(".menu-toolbar p"),s=document.querySelector(".menu-toolbar span"),m=document.querySelector(".map-link");if(b)b.textContent=(menuLabels[lang]||menuLabels.es).browse;if(s)s.textContent=(menuLabels[lang]||menuLabels.es).prices;if(m)m.textContent=lang==="en"?"Open location in Google Maps ↗":"Ver ubicación en Google Maps ↗";};
renderMenu(document.documentElement.lang||"es");


// TACO DE PARIS — functional WhatsApp ordering cart
(function(){
  const cart = new Map();
  let orderType = "pickup";
  let cartOpen = false;
  const t = {
    es:{add:"Añadir",cart:"Tu pedido",empty:"Aún no has añadido productos.",subtotal:"Subtotal",pickup:"Recoger",delivery:"Delivery",name:"Tu nombre",phone:"Teléfono (opcional)",address:"Dirección de entrega",area:"Barrio / zona",addressHint:"Dirección completa para la entrega",deliveryInfo:"Entrega en un radio de 3 km · Pedido mínimo 10 €. El coste de entrega se confirma con el restaurante.",pickupInfo:"Recoge tu pedido en el local.",charge:"Coste de entrega: por confirmar",minimum:"El pedido mínimo es de 10 €.",continue:"Seguir eligiendo",send:"Enviar pedido por WhatsApp",remove:"Quitar",close:"Cerrar",choose:"Selecciona recogida o delivery",addressRequired:"Escribe la dirección para la entrega.",confirm:"El restaurante confirmará disponibilidad y coste de entrega por WhatsApp.",added:"Añadido al pedido"},
    en:{add:"Add",cart:"Your order",empty:"You haven't added any items yet.",subtotal:"Subtotal",pickup:"Pickup",delivery:"Delivery",name:"Your name",phone:"Phone (optional)",address:"Delivery address",area:"Neighbourhood / area",addressHint:"Full delivery address",deliveryInfo:"Delivery within 3 km · €10 minimum order. Delivery charge is confirmed by the restaurant.",pickupInfo:"Collect your order at the restaurant.",charge:"Delivery charge: to be confirmed",minimum:"The minimum order is €10.",continue:"Continue browsing",send:"Send order on WhatsApp",remove:"Remove",close:"Close",choose:"Choose pickup or delivery",addressRequired:"Please enter your delivery address.",confirm:"The restaurant will confirm availability and delivery charge on WhatsApp.",added:"Added to your order"}
  };
  const tr=()=>t[document.documentElement.lang==="en"?"en":"es"];
  const money=n=>"€"+Number(n).toFixed(2).replace(/\.00$/,"");
  function ensureUI(){
    if(document.getElementById("cart-launcher"))return;
    const launcher=document.createElement("button");launcher.id="cart-launcher";launcher.type="button";launcher.innerHTML='<span class="cart-launch-icon">🛍</span><span class="cart-launch-label">Pedido</span><b id="cart-count">0</b><strong id="cart-total">€0</strong>';launcher.addEventListener("click",()=>{cartOpen=true;renderCart()});document.body.appendChild(launcher);
    const layer=document.createElement("div");layer.id="cart-layer";layer.className="cart-layer";layer.innerHTML='<section class="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title"><div class="cart-head"><div><p class="cart-kicker">TACO DE PARIS</p><h2 id="cart-title">Tu pedido</h2></div><button type="button" class="cart-close" aria-label="Close">×</button></div><div id="cart-lines" class="cart-lines"></div><div class="cart-summary"><div class="cart-subtotal"><span id="cart-subtotal-label">Subtotal</span><strong id="cart-subtotal">€0</strong></div><p id="cart-delivery-note" class="cart-delivery-note"></p><p id="cart-validation" class="cart-validation" aria-live="polite"></p><div class="cart-type"><button type="button" data-type="pickup" class="selected">Recoger</button><button type="button" data-type="delivery">Delivery</button></div><div id="cart-customer-fields" class="cart-customer-fields"><input id="order-name" type="text" autocomplete="name" placeholder="Tu nombre"><input id="order-phone" type="tel" autocomplete="tel" placeholder="Teléfono (opcional)"><div id="delivery-fields" hidden><input id="order-address" type="text" autocomplete="street-address" placeholder="Dirección completa para la entrega"><input id="order-area" type="text" placeholder="Barrio / zona"></div></div><p class="cart-confirm-note" id="cart-confirm-note"></p><button type="button" id="send-whatsapp-order" class="cart-send">Enviar pedido por WhatsApp ↗</button><button type="button" id="keep-shopping" class="cart-continue">Seguir eligiendo</button></div></section>';
    layer.addEventListener("click",e=>{if(e.target===layer)closeCart()});layer.querySelector(".cart-close").addEventListener("click",closeCart);layer.querySelector("#keep-shopping").addEventListener("click",closeCart);
    layer.querySelectorAll("[data-type]").forEach(btn=>btn.addEventListener("click",()=>{orderType=btn.dataset.type;renderCart()}));
    layer.querySelector("#send-whatsapp-order").addEventListener("click",sendOrder);
    document.body.appendChild(layer);
    document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCart()});
  }
  function total(){let n=0;cart.forEach(v=>n+=Number(v.price)*v.qty);return n}
  function renderCart(){
    ensureUI();const lang=tr();const layer=document.getElementById("cart-layer");layer.classList.toggle("open",cartOpen);document.body.classList.toggle("cart-lock",cartOpen);
    const lines=document.getElementById("cart-lines");
    if(!cart.size){lines.innerHTML='<p class="cart-empty">'+lang.empty+'</p>'}
    else lines.innerHTML=Array.from(cart.entries()).map(([key,item])=>'<article class="cart-line"><div class="cart-line-main"><strong>'+item.name+'</strong><small>'+item.category+' · '+money(item.price)+'</small></div><div class="cart-qty"><button type="button" data-cart-action="minus" data-key="'+key+'" aria-label="Decrease">−</button><b>'+item.qty+'</b><button type="button" data-cart-action="plus" data-key="'+key+'" aria-label="Increase">+</button></div><strong class="cart-line-price">'+money(item.price*item.qty)+'</strong><button type="button" class="cart-remove" data-cart-action="remove" data-key="'+key+'" aria-label="'+lang.remove+'">×</button></article>').join("");
    lines.querySelectorAll("[data-cart-action]").forEach(btn=>btn.addEventListener("click",()=>{const item=cart.get(btn.dataset.key);if(!item)return;if(btn.dataset.cartAction==="plus")item.qty++;if(btn.dataset.cartAction==="minus")item.qty--;if(btn.dataset.cartAction==="remove")item.qty=0;if(item.qty<=0)cart.delete(btn.dataset.key);renderCart()}));
    const sum=total();document.getElementById("cart-subtotal").textContent=money(sum);document.getElementById("cart-subtotal-label").textContent=lang.subtotal;document.getElementById("cart-title").textContent=lang.cart;
    document.getElementById("cart-count").textContent=Array.from(cart.values()).reduce((a,x)=>a+x.qty,0);document.getElementById("cart-total").textContent=money(sum);
    const delivery=orderType==="delivery";document.querySelectorAll(".cart-type button").forEach(b=>{b.classList.toggle("selected",b.dataset.type===orderType);b.textContent=b.dataset.type==="pickup"?lang.pickup:lang.delivery});
    document.getElementById("delivery-fields").hidden=!delivery;document.getElementById("cart-delivery-note").textContent=delivery?lang.deliveryInfo:lang.pickupInfo;document.getElementById("cart-confirm-note").textContent=delivery?lang.charge+" · "+lang.confirm:lang.confirm;
    document.getElementById("cart-validation").textContent=cart.size&&sum<10?lang.minimum:"";
    document.getElementById("send-whatsapp-order").textContent=lang.send+" ↗";document.getElementById("keep-shopping").textContent=lang.continue;
    document.getElementById("order-name").placeholder=lang.name;document.getElementById("order-phone").placeholder=lang.phone;document.getElementById("order-address").placeholder=lang.addressHint;document.getElementById("order-area").placeholder=lang.area;
    document.getElementById("cart-launcher").querySelector(".cart-launch-label").textContent=lang.cart;
  }
  function closeCart(){cartOpen=false;const layer=document.getElementById("cart-layer");if(layer)layer.classList.remove("open");document.body.classList.remove("cart-lock")}
  function sendOrder(){
    const lang=tr(),sum=total();if(!cart.size)return;
    const validation=document.getElementById("cart-validation");
    if(orderType==="delivery"&&sum<10){validation.textContent=lang.minimum;return}
    const name=document.getElementById("order-name").value.trim(),phone=document.getElementById("order-phone").value.trim(),address=document.getElementById("order-address").value.trim(),area=document.getElementById("order-area").value.trim();
    if(orderType==="delivery"&&!address){validation.textContent=lang.addressRequired;document.getElementById("order-address").focus();return}
    const en=document.documentElement.lang==="en";const rows=Array.from(cart.values()).map(x=>"- "+x.qty+" × "+x.name+" ("+money(x.price)+" each) = "+money(x.price*x.qty)).join("\n");
    const msg=(en?"Hello TACO DE PARIS! I'd like to place an order:\n\n":"¡Hola TACO DE PARIS! Quiero hacer un pedido:\n\n")+rows+"\n\n"+(en?"Subtotal: ":"Subtotal: ")+money(sum)+"\n"+(en?"Order type: ":"Tipo de pedido: ")+(orderType==="pickup"?(en?"Pickup":"Recogida"):(en?"Delivery":"Delivery"))+"\n";
    const details=[name&&(en?"Name: ":"Nombre: ")+name,phone&&(en?"Phone: ":"Teléfono: ")+phone,orderType==="delivery"&&(en?"Address: ":"Dirección: ")+address,orderType==="delivery"&&area&&(en?"Area: ":"Zona: ")+area].filter(Boolean).join("\n");
    const note=orderType==="delivery"?(en?"Delivery charge to be confirmed by restaurant. Delivery requested within 3 km; €10 minimum.":"Coste de entrega pendiente de confirmar por el restaurante. Entrega solicitada dentro de 3 km; mínimo 10 €."):(en?"Please confirm availability and pickup time.":"Por favor, confirmad disponibilidad y hora de recogida.");
    const url="https://wa.me/34622456838?text="+encodeURIComponent(msg+(details?"\n"+details+"\n":"\n")+note);
    window.open(url,"_blank","noopener");
  }
  document.addEventListener("click",e=>{const btn=e.target.closest("[data-add-cart]");if(!btn)return;const c=menuData.find(x=>x.id===btn.dataset.category);const item=c&&c.items[Number(btn.dataset.index)];if(!item)return;const key=c.id+"-"+btn.dataset.index;const existing=cart.get(key);if(existing)existing.qty++;else cart.set(key,{name:item[0],price:Number(item[1]),qty:1,category:document.documentElement.lang==="en"?c.en:c.es});renderCart();cartOpen=true;renderCart()});
  const oldRender=renderMenu;renderMenu=function(lang){oldRender(lang);const cats=document.querySelectorAll(".menu-category");cats.forEach((section,ci)=>{section.querySelectorAll(".menu-item").forEach((item,ii)=>{const button=document.createElement("button");button.type="button";button.className="menu-add";button.dataset.addCart="1";button.dataset.category=menuData[ci].id;button.dataset.index=String(ii);button.textContent=tr().add;item.appendChild(button)})}) ;if(document.getElementById("cart-layer"))renderCart()};
  ensureUI();renderMenu(document.documentElement.lang||"es");renderCart();
})();
