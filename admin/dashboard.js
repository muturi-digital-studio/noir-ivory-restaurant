const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const seedReservations=[
{id:1,guest:"Olivia Martin",email:"olivia.martin@email.com",phone:"+264 81 234 5678",date:"2026-12-23",time:"19:00",guests:2,status:"Pending"},
{id:2,guest:"James Wilson",email:"j.wilson@email.com",phone:"+264 81 345 6789",date:"2026-12-23",time:"19:30",guests:4,status:"Confirmed"},
{id:3,guest:"Amara Ndlovu",email:"amara@email.com",phone:"+264 81 456 7890",date:"2026-12-24",time:"20:00",guests:3,status:"Pending"},
{id:4,guest:"Daniel Smith",email:"daniel.s@email.com",phone:"+264 81 567 8901",date:"2026-12-24",time:"18:30",guests:2,status:"Confirmed"},
{id:5,guest:"Lena Jacobs",email:"lena.j@email.com",phone:"+264 81 678 9012",date:"2026-12-25",time:"19:00",guests:5,status:"Pending"},
{id:6,guest:"Peter Amutenya",email:"peter.a@email.com",phone:"+264 81 789 0123",date:"2026-12-22",time:"18:00",guests:2,status:"Cancelled"}
];
const seedMenu=[
{id:1,name:"Truffle mushroom risotto",category:"Mains",price:185,description:"Creamy arborio rice, wild mushrooms and parmesan.",available:true,icon:"🍚"},
{id:2,name:"Pan-seared salmon",category:"Mains",price:245,description:"Lemon butter, seasonal greens and herb oil.",available:true,icon:"🐟"},
{id:3,name:"Slow-braised short rib",category:"Mains",price:265,description:"Red wine jus, silky mash and glazed carrots.",available:true,icon:"🥩"},
{id:4,name:"Burrata & heirloom tomato",category:"Starters",price:125,description:"Fresh burrata, ripe tomato and basil.",available:true,icon:"🍅"},
{id:5,name:"Roasted pumpkin soup",category:"Starters",price:85,description:"Velvety pumpkin, toasted seeds and cream.",available:true,icon:"🥣"},
{id:6,name:"Dark chocolate fondant",category:"Desserts",price:95,description:"Warm chocolate centre with vanilla bean ice cream.",available:true,icon:"🍫"},
{id:7,name:"Vanilla panna cotta",category:"Desserts",price:80,description:"Vanilla cream, berry compote and almond crumb.",available:false,icon:"🍮"},
{id:8,name:"House lemonade",category:"Drinks",price:45,description:"Fresh lemon, mint and a little sparkle.",available:true,icon:"🍋"},
{id:9,name:"Espresso martini",category:"Drinks",price:95,description:"Vodka, fresh espresso and coffee liqueur.",available:true,icon:"☕"}
];
const seedOrders=[
{id:"#NI-1048",customer:"Mia K.",items:"2 × Salmon, 1 × Lemonade",total:535,status:"Preparing"},
{id:"#NI-1047",customer:"Theo P.",items:"1 × Short rib, 2 × Fondant",total:455,status:"Ready"},
{id:"#NI-1046",customer:"Sarah L.",items:"2 × Risotto",total:370,status:"Completed"},
{id:"#NI-1045",customer:"Noah M.",items:"1 × Burrata, 1 × Salmon",total:370,status:"Completed"}
];
const seedCustomers=[
{name:"Olivia Martin",email:"olivia.martin@email.com",phone:"+264 81 234 5678",visits:4,last:"Today"},
{name:"James Wilson",email:"j.wilson@email.com",phone:"+264 81 345 6789",visits:7,last:"Today"},
{name:"Amara Ndlovu",email:"amara@email.com",phone:"+264 81 456 7890",visits:2,last:"Dec 18, 2026"},
{name:"Daniel Smith",email:"daniel.s@email.com",phone:"+264 81 567 8901",visits:3,last:"Dec 15, 2026"},
{name:"Lena Jacobs",email:"lena.j@email.com",phone:"+264 81 678 9012",visits:5,last:"Dec 12, 2026"}
];
const load=(key,fallback)=>{try{return JSON.parse(localStorage.getItem("ni-"+key))||fallback}catch{return fallback}};
let reservations=load("reservations",seedReservations),menu=load("menu",seedMenu),orders=load("orders",seedOrders),settings=load("settings",null);
const save=(key,data)=>localStorage.setItem("ni-"+key,JSON.stringify(data));
const money=n=>"N$ "+Number(n).toFixed(2);
const initials=name=>name.split(" ").map(p=>p[0]).slice(0,2).join("").toUpperCase();
const dateLabel=d=>new Date(d+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2600)}
function setView(view){$$(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+view));$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));$("#crumb").textContent=view.charAt(0).toUpperCase()+view.slice(1);$("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});if(view==="overview")renderOverview()}
$$(".nav-link").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
$$("[data-goto]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.goto)));
$("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#notificationButton").addEventListener("click",()=>toast("You're all caught up on notifications."));
$("#today").textContent=new Date().toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
$("#year").textContent=new Date().getFullYear();
function badge(status){return `<span class="status ${status}">${status}</span>`}
function guestCell(name,email){return `<div class="guest-cell"><span class="guest-initial">${initials(name)}</span><span><strong>${name}</strong><small>${email||"Added by admin"}</small></span></div>`}
function renderReservations(){
 const q=($("#reservationSearch")?.value||"").toLowerCase(),filter=$("#reservationFilter")?.value||"all";
 const list=reservations.filter(r=>(r.guest+" "+r.email).toLowerCase().includes(q)&&(filter==="all"||r.status===filter));
 $("#reservationsTable").innerHTML=list.length?list.map(r=>`<tr><td>${guestCell(r.guest,r.email)}</td><td>${dateLabel(r.date)} · ${r.time}</td><td>${r.guests} guests</td><td>${r.phone||r.email||"—"}</td><td>${badge(r.status)}</td><td>${r.status==="Pending"?`<button class="row-action" data-confirm="${r.id}">Confirm</button>`:""} <button class="row-action" data-cancel="${r.id}">${r.status==="Cancelled"?"—":"Cancel"}</button></td></tr>`).join(""):`<tr><td colspan="6" class="empty-state">No reservations match your search.</td></tr>`;
 $("#recentReservations").innerHTML=reservations.slice(0,4).map(r=>`<tr><td>${guestCell(r.guest,r.email)}</td><td>${dateLabel(r.date)}<br><small>${r.time}</small></td><td>${r.guests}</td><td>${badge(r.status)}</td><td></td></tr>`).join("");
 $("#pendingCount").textContent=reservations.filter(r=>r.status==="Pending").length;
 $("#statReservations").textContent=reservations.length+42;
 $("#statPending").textContent=reservations.filter(r=>r.status==="Pending").length;
}
function renderMenu(){
 const q=($("#menuSearch")?.value||"").toLowerCase(),cat=$("#menuCategory")?.value||"all";
 const list=menu.filter(m=>(m.name+" "+m.description).toLowerCase().includes(q)&&(cat==="all"||m.category===cat));
 $("#menuAdminGrid").innerHTML=list.length?list.map(m=>`<article class="menu-admin-card"><div class="menu-card-top"><span class="food-icon">${m.icon||"🍽️"}</span><span class="availability ${m.available?"":"off"}">${m.available?"● Available":"○ Unavailable"}</span></div><h3>${m.name}</h3><p>${m.description||"No description added."}</p><div class="menu-card-bottom"><strong>${money(m.price)}</strong><div class="menu-card-actions"><button data-edit="${m.id}">Edit</button><button class="delete" data-delete="${m.id}">Delete</button></div></div></article>`).join(""):`<div class="panel empty-state">No menu items found.</div>`;
 $("#statMenu").textContent=menu.filter(m=>m.available).length;
 $("#popularDishes").innerHTML=menu.slice(0,4).map(m=>`<div class="popular-item"><span class="dish-thumb">${m.icon||"🍽️"}</span><div><strong>${m.name}</strong><small>${m.category}</small></div><b>${money(m.price)}</b></div>`).join("");
}
function renderOrders(){const q=($("#orderSearch")?.value||"").toLowerCase(),f=$("#orderFilter")?.value||"all";const list=orders.filter(o=>(o.id+" "+o.customer).toLowerCase().includes(q)&&(f==="all"||o.status===f));$("#ordersTable").innerHTML=list.map(o=>`<tr><td><strong>${o.id}</strong></td><td>${o.customer}</td><td>${o.items}</td><td>${money(o.total)}</td><td>${badge(o.status)}</td><td><select data-order="${o.id}" aria-label="Update ${o.id} status"><option ${o.status==="Preparing"?"selected":""}>Preparing</option><option ${o.status==="Ready"?"selected":""}>Ready</option><option ${o.status==="Completed"?"selected":""}>Completed</option></select></td></tr>`).join("")}
function renderCustomers(){const q=($("#customerSearch")?.value||"").toLowerCase();const list=seedCustomers.filter(c=>(c.name+" "+c.email).toLowerCase().includes(q));$("#customersTable").innerHTML=list.map(c=>`<tr><td>${guestCell(c.name,"Guest profile")}</td><td>${c.email}</td><td>${c.phone}</td><td>${c.visits}</td><td>${c.last}</td></tr>`).join("")}
function renderOverview(){renderReservations();renderMenu();renderOrders();$("#statOrders").textContent=orders.length+4}
function renderAll(){renderOverview();renderReservations();renderMenu();renderOrders();renderCustomers()}
$("#reservationSearch").addEventListener("input",renderReservations);$("#reservationFilter").addEventListener("change",renderReservations);
$("#menuSearch").addEventListener("input",renderMenu);$("#menuCategory").addEventListener("change",renderMenu);
$("#orderSearch").addEventListener("input",renderOrders);$("#orderFilter").addEventListener("change",renderOrders);$("#customerSearch").addEventListener("input",renderCustomers);
document.addEventListener("click",e=>{
 const confirm=e.target.closest("[data-confirm]");if(confirm){const r=reservations.find(x=>x.id===Number(confirm.dataset.confirm));r.status="Confirmed";save("reservations",reservations);renderAll();toast("Reservation confirmed.");}
 const cancel=e.target.closest("[data-cancel]");if(cancel){const r=reservations.find(x=>x.id===Number(cancel.dataset.cancel));if(r){r.status="Cancelled";save("reservations",reservations);renderAll();toast("Reservation updated.");}}
 const edit=e.target.closest("[data-edit]");if(edit)openMenuDialog(menu.find(m=>m.id===Number(edit.dataset.edit)));
 const del=e.target.closest("[data-delete]");if(del&&confirmDelete("Delete this menu item?")){menu=menu.filter(m=>m.id!==Number(del.dataset.delete));save("menu",menu);renderAll();toast("Menu item deleted.");}
 if(e.target.matches("[data-close]"))e.target.closest("dialog").close();
});
function confirmDelete(msg){return window.confirm(msg)}
const itemDialog=$("#itemDialog"),itemForm=$("#itemForm");
function openMenuDialog(item=null){itemForm.reset();itemForm.elements.id.value=item?.id||"";$("#itemDialogTitle").textContent=item?"Edit menu item":"Add menu item";if(item){itemForm.elements.name.value=item.name;itemForm.elements.category.value=item.category;itemForm.elements.price.value=item.price;itemForm.elements.description.value=item.description;itemForm.elements.available.checked=item.available;}itemDialog.showModal()}
$("#addMenuItem").addEventListener("click",()=>openMenuDialog());
itemForm.addEventListener("submit",e=>{e.preventDefault();const f=new FormData(itemForm),id=f.get("id");const data={id:id?Number(id):Date.now(),name:f.get("name").trim(),category:f.get("category"),price:Number(f.get("price")),description:f.get("description").trim(),available:f.get("available")==="on",icon:"🍽️"};if(id){const i=menu.findIndex(m=>m.id===Number(id));data.icon=menu[i]?.icon||"🍽️";menu[i]=data}else menu.unshift(data);save("menu",menu);itemDialog.close();renderAll();toast("Menu saved successfully.")});
const reservationDialog=$("#reservationDialog"),reservationForm=$("#reservationForm");
$("#addReservation").addEventListener("click",()=>reservationDialog.showModal());
reservationForm.addEventListener("submit",e=>{e.preventDefault();const f=new FormData(reservationForm);reservations.unshift({id:Date.now(),guest:f.get("guest").trim(),date:f.get("date"),time:f.get("time"),guests:Number(f.get("guests")),phone:f.get("phone"),email:f.get("email"),status:"Pending"});save("reservations",reservations);reservationDialog.close();reservationForm.reset();renderAll();toast("Reservation added.")});
document.addEventListener("change",e=>{if(e.target.matches("[data-order]")){const order=orders.find(o=>o.id===e.target.dataset.order);order.status=e.target.value;save("orders",orders);renderOrders();toast("Order status updated.")}});
const settingsForm=$("#settingsForm");
if(settings){Object.entries(settings).forEach(([k,v])=>{if(settingsForm.elements[k])settingsForm.elements[k].value=v})}
settingsForm.addEventListener("submit",e=>{e.preventDefault();settings=Object.fromEntries(new FormData(settingsForm));save("settings",settings);$("#settingsMessage").textContent="Changes saved in this browser.";toast("Website settings saved.")});
renderAll();
