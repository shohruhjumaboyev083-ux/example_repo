const tg = window.Telegram?.WebApp;
tg?.ready(); tg?.expand();
const catalog = {
  "PUBG Mobile": [["60 UC",12000],["325 UC",59000],["660 UC",115000],["1800 UC",290000]],
  "Free Fire": [["100 Diamond",11000],["310 Diamond",32000],["520 Diamond",51000],["1060 Diamond",99000]],
  "Mobile Legends": [["86 Diamond",12000],["172 Diamond",24000],["520 Diamond",51000],["1060 Diamond",99000]]
};
let game="PUBG Mobile", balance=100000, orders=[];
const $=id=>document.getElementById(id);
function money(n){return n.toLocaleString("en-US")+" UZS"}
function renderPacks(){ $("gameTitle").textContent=game; $("pack").innerHTML=catalog[game].map(([n,p])=>`<option value="${n}">${n}</option>`).join(""); renderPrice(); }
function renderPrice(){const p=catalog[game].find(x=>x[0]===$("pack").value);$("price").textContent=money(p?.[1]||0)}
function render(){ $("balance").textContent=money(balance); $("orders").innerHTML=orders.length?orders.map(o=>`<div class="order"><b>${o.game}</b> · ${o.pack}<br>ID: ${o.player} · ${money(o.price)}<br>Holat: Demo buyurtma</div>`).join(""):"Hozircha buyurtma yo‘q."; }
document.querySelectorAll(".game").forEach(b=>b.addEventListener("click",()=>{game=b.dataset.game;document.querySelectorAll(".game").forEach(x=>x.classList.toggle("active",x===b));renderPacks()}));
$("pack").addEventListener("change",renderPrice);
$("add").addEventListener("click",()=>{balance+=50000;render();$("message").textContent="50 000 UZS demo balansga qo‘shildi."});
$("buy").addEventListener("click",()=>{const player=$("player").value.trim();if(!player){$("message").textContent="Avval Player ID kiriting.";return}const [pack,price]=catalog[game].find(x=>x[0]===$("pack").value);if(balance<price){$("message").textContent="Demo balans yetarli emas. Balansni to‘ldiring.";return}balance-=price;orders.unshift({game,pack,price,player});render();$("message").textContent="Demo buyurtma qabul qilindi. Haqiqiy donat yuborilmadi.";});
renderPacks();render();
