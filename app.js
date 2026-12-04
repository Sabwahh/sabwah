const books = [
  {title:"الأيام",author:"طه حسين",category:"أدب",description:"سيرة أدبية من أبرز أعمال الأدب العربي."},
  {title:"تاريخ اليمن القديم",author:"قسم التاريخ",category:"تاريخ",description:"مدخل تعريفي إلى تاريخ اليمن وحضاراته."},
  {title:"الثقافة العربية",author:"قسم الثقافة",category:"ثقافة",description:"موضوعات مختارة في الثقافة والتراث العربي."}
];
let selected = "الكل";
const booksNode = document.getElementById("books");
const searchNode = document.getElementById("search");
const emptyNode = document.getElementById("empty");
const countNode = document.getElementById("book-count");
function render(){
  const q = searchNode.value.trim().toLowerCase();
  const filtered = books.filter(b => (selected==="الكل" || b.category===selected) && [b.title,b.author,b.category,b.description].some(v=>v.toLowerCase().includes(q)));
  booksNode.innerHTML = filtered.map(b => `<article class="book-card"><div class="book-cover">ص</div><h3>${b.title}</h3><p>${b.author}</p><span class="category">${b.category}</span><p style="margin-top:10px">${b.description}</p></article>`).join("");
  emptyNode.hidden = filtered.length>0;
  countNode.textContent = `${filtered.length} كتب`;
}
document.getElementById("filters").addEventListener("click",e=>{
  const btn=e.target.closest("button[data-category]"); if(!btn)return;
  selected=btn.dataset.category;
  document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===btn));
  render();
});
searchNode.addEventListener("input",render);
document.getElementById("year").textContent=new Date().getFullYear();
render();
