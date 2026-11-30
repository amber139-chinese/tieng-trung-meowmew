/* Danh sách bài: thêm bài mới chỉ cần thêm 1 dòng ở đây.
   [slug, chữ Hán, tên Việt, mô tả ngắn, nhóm, thời kỳ, phút đọc] */
const LESSONS=[
["pangu","盘古开天地","Bàn Cổ khai thiên lập địa","Thuở hỗn mang như quả trứng khổng lồ, và người khổng lồ chống trời tách đất.","myth","Thần thoại khởi nguyên",6],
["fuxi-bagua","伏羲画卦","Phục Hy vẽ Bát quái","Người ngước nhìn trời đất và vạch nên tám quẻ – nền tảng của Kinh Dịch.","myth","Thần thoại cổ đại",6],
["nuwa","女娲补天","Nữ Oa vá trời","Nữ thần luyện đá ngũ sắc vá bầu trời nứt vỡ, dựng lại trật tự thế gian.","myth","Thần thoại cổ đại",7],
["houyi-change","后羿射日与嫦娥奔月","Hậu Nghệ bắn mặt trời · Hằng Nga bay lên cung trăng","Người anh hùng, thuốc trường sinh và nguồn gốc của ánh trăng mùa thu.","myth","Thần thoại cổ đại",8],
["yu-great-flood","大禹治水","Đại Vũ trị thủy","Nước lũ tràn bờ, một người dẫn dòng thay vì chắn dòng – câu chuyện về trị thủy và hợp sức cộng đồng.","myth","Thần thoại cổ đại",7],
["shennong-herbs","神农尝百草","Thần Nông nếm trăm loại thảo mộc","Vị thủy tổ nghề nông thử vị cây cỏ, dạy dân gieo ngũ cốc và phân biệt thứ có ích với thứ có hại.","craft","Thần thoại cổ đại",7],
["rice-cultivation","水稻种植","Nguồn gốc nghề trồng lúa nước","Từ hạt lúa hoang bên Trường Giang đến nền nông nghiệp định cư.","craft","Thời tiền sử",7],
["silk-sericulture","养蚕与丝绸","Nghề nuôi tằm và dệt lụa","Con tằm, cành dâu và sợi tơ nối Trung Hoa với thế giới trên Con đường Tơ lụa.","craft","Từ thời Tân thạch khí",7],
["papermaking","造纸术","Nghề làm giấy","Từ vỏ cây, giẻ rách đến tờ giấy – phát minh đổi thay cách con người ghi chép.","invention","Thời Hán",7],
["woodblock-printing","雕版印刷术","In mộc bản","Khắc chữ lên ván gỗ để nhân bản sách vở, mở đường cho tri thức lan rộng.","invention","Thời Đường – Tống",7],
["gunpowder","火药","Thuốc súng","Từ thí nghiệm luyện đan đến pháo hoa và hỏa khí – một phát minh có hai mặt.","invention","Thời Đường – Tống",7],
["compass-maritime","指南针与航海","La bàn và hàng hải","Từ muôi đá nam châm đến những đoàn bảo thuyền vượt đại dương.","invention","Thời Tống – Minh",7],
["dujiangyan","都江堰","Đô Giang Yển","Hệ thống thủy lợi hơn hai nghìn năm tuổi, điều tiết dòng Mân Giang mà không chắn ngang sông.","build","Thời Chiến Quốc",7],
["great-wall","万里长城","Vạn Lý Trường Thành","Một hệ thống phòng thủ được nối dài qua nhiều triều đại, không phải bức tường xây một lần.","build","Nhiều triều đại",8],
["silk-road","丝绸之路","Con đường Tơ lụa","Không phải một con đường mà là cả mạng lưới nối Á – Âu: hàng hóa, tôn giáo và tri thức cùng lên đường.","exchange","Từ thời Hán",8],
["grand-canal","大运河","Đại Vận Hà","Đường thủy nhân tạo nối Bắc – Nam: các giai đoạn đào, vận tải lương thực, âu thuyền và di sản.","build","Từ thế kỷ V TCN",7],
["zheng-he","郑和下西洋","Trịnh Hòa hạ Tây Dương","Bảy chuyến hải hành thời Minh: hạm đội, ngoại giao và giao thương trên Ấn Độ Dương.","exchange","Thời Minh",8],
["chinese-calligraphy","中国书法","Thư pháp Trung Hoa","Bút, mực, giấy, nghiên và năm dạng chữ – khi chữ viết trở thành nghệ thuật.","arts","Từ thời Tần – Hán",7],
["chinese-painting","中国画","Hội họa Trung Hoa","Sơn thủy, hoa điểu, khoảng trắng và thơ – thế giới ý cảnh của tranh mực.","arts","Từ thời Đông Tấn",7],
["keju-exams","科举制度","Chế độ khoa cử","Con đường thi cử mở lối vào quan trường – cơ hội dịch chuyển xã hội và những giới hạn của nó.","society","Từ thời Tùy đến 1905",8],
["traditional-medicine","中医药","Y học cổ truyền Trung Hoa","Bản thảo, kinh điển, âm dương ngũ hành và cách người xưa chăm sóc sức khỏe.","society","Từ thời Hán",8],
["chinese-porcelain","中国陶瓷","Gốm sứ Trung Hoa","Từ đất và lửa đến bình Thanh Hoa vượt đại dương cùng Cảnh Đức Trấn.","craft","Từ thời cổ đại",7],
["tea-culture","中国茶文化","Văn hóa trà Trung Hoa","Lục Vũ và Trà Kinh, sáu nhóm trà và những chén trà nối người trồng chè với người thưởng trà.","craft","Từ thời cổ đại",7],
["classical-gardens","中国古典园林","Vườn cổ điển Trung Hoa","Núi đá, nước, cây cối và đình hiên – một bức tranh sơn thủy có thể bước vào.","arts","Thời Minh – Thanh",7],
["traditional-music","中国传统音乐","Âm nhạc truyền thống Trung Hoa","Cổ cầm, tỳ bà, nhị hồ, ngũ cung và âm nhạc của nhiều vùng, nhiều cộng đồng.","arts","Từ thời cổ đại",8],
["chinese-opera","中国戏曲","Kinh kịch và hí khúc Trung Hoa","Giọng hát, động tác, mặt phổ và quy ước sân khấu – một thế giới kể chuyện bằng ước lệ.","arts","Từ thời Tống – Nguyên",8],
["traditional-festivals","中国传统节日","Lễ hội truyền thống Trung Quốc","Mười lễ hội từ Tết đến Tiểu Niên: phong tục, ẩm thực và những truyền thuyết dân gian.","arts","Lịch âm – dương",9],
["traditional-clothing","中国传统服饰","Trang phục truyền thống Trung Quốc","Hán phục, Đường trang, sườn xám, màu sắc và hoa văn – bài song ngữ có pinyin, từ vựng và luyện nói.","arts","Qua nhiều triều đại",12]];
const GROUPS=[["myth","Thần thoại & truyền thuyết","神话","Những câu chuyện kể về khởi nguyên của trời đất, con người và các vị anh hùng."],
["craft","Nông nghiệp & nghề thủ công","农桑","Hạt lúa, con tằm – nền tảng của đời sống và nền văn minh nông nghiệp."],
["invention","Phát minh","发明","Giấy, in ấn, thuốc súng, la bàn – những sáng chế làm đổi thay lịch sử."],
["build","Công trình & di sản","工程","Thủy lợi và phòng thủ – những công trình lớn dựng nên bằng tri thức và sức lao động nhiều thế hệ."],
["exchange","Giao lưu & thương mại","交流","Con đường Tơ lụa và hải hành thời Minh – nơi hàng hóa, con người và tri thức gặp nhau."],
["society","Tri thức & xã hội","学问","Thi cử và y học – nơi tri thức được tổ chức, truyền dạy và đi vào đời sống."],
["arts","Văn hóa & nghệ thuật","文艺","Thư pháp, hội họa, vườn cảnh, âm nhạc, hí khúc, lễ hội và trang phục – nơi chữ viết và hình ảnh trở thành thẩm mỹ."]];
const LS=(()=>{try{return window.localStorage}catch(e){return null}})();
const isDone=s=>{try{return LS&&LS.getItem("civ:done:"+s)==="1"}catch(e){return false}};
document.documentElement.classList.add("js");
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* ===== TRANG CHỦ THƯ VIỆN ===== */
const root=$("#library");
if(root){
 const done=LESSONS.filter(l=>isDone(l[0])).length,pct=Math.round(done/LESSONS.length*100);
 const pr=$("#progress");if(pr){pr.style.setProperty("--p",pct);pr.innerHTML=`<span class="ring"></span><span>Đã đọc <b>${done}/${LESSONS.length}</b> bài</span>`}
 const card=l=>`<a class="card ${isDone(l[0])?"is-done":""}" href="${l[0]}.html" data-g="${l[4]}"><div class="cover"><img src="assets/img/${l[0]}.svg" alt="" loading="lazy"><span class="no">${String(LESSONS.indexOf(l)+1).padStart(2,"0")}</span><span class="read">✓ ĐÃ ĐỌC</span></div><div class="body"><span class="zh">${l[1]}</span><h3>${l[2]}</h3><p>${l[3]}</p><div class="meta"><span class="era">${l[5]}</span><span>${l[6]} phút đọc</span><span class="go">Đọc truyện →</span></div></div></a>`;
 root.innerHTML=GROUPS.map(g=>`<section class="group" data-g="${g[0]}"><header><h2><small>${g[2]}</small>${g[1]}</h2><span class="zh-tag">${g[2]}</span></header><div class="cards">${LESSONS.filter(l=>l[4]===g[0]).map(card).join("")}</div></section>`).join("");
 const f=$("#filters");
 if(f){f.innerHTML=`<button aria-pressed="true" data-f="all">Tất cả</button>`+GROUPS.map(g=>`<button aria-pressed="false" data-f="${g[0]}">${g[1].split(" & ")[0]}</button>`).join("");
  f.onclick=e=>{const b=e.target.closest("button");if(!b)return;$$("button",f).forEach(x=>x.setAttribute("aria-pressed",x===b));$$(".group",root).forEach(g=>g.hidden=b.dataset.f!=="all"&&g.dataset.g!==b.dataset.f)}}
 const p=$("#path");if(p)p.innerHTML=LESSONS.map(l=>`<li class="${isDone(l[0])?"is-done":""}"><a href="${l[0]}.html"><span class="z">${l[1].slice(0,4)}</span><span class="v">${l[2].split(" · ")[0]}</span></a></li>`).join("");
 return}
/* ===== TRANG BÀI ĐỌC ===== */
const slug=document.body.dataset.slug,KEY="civ:done:"+slug;
const bar=$("#bar");if(bar)addEventListener("scroll",()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+"%"},{passive:true});
/* hiện nội dung: có IntersectionObserver thì làm hiệu ứng, luôn có phương án dự phòng */
const rv=$$(".rv");
if("IntersectionObserver"in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.04});rv.forEach(e=>io.observe(e));setTimeout(()=>rv.forEach(e=>e.classList.add("in")),2500)}else rv.forEach(e=>e.classList.add("in"));
const toc=$(".toc");const secs=$$("article section[id]");
if(toc){secs.forEach(s=>{const a=document.createElement("a");a.href="#"+s.id;a.textContent=s.dataset.t||s.id;toc.append(a)});
 const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$(".toc a").forEach(a=>{const on=a.hash==="#"+e.target.id;a.classList.toggle("on",on);if(on&&innerWidth<=860)a.scrollIntoView({inline:"center",block:"nearest"})})}),{rootMargin:"-25% 0px -65% 0px"});secs.forEach(s=>so.observe(s))}
/* nét bút thủy mặc: làm các hình minh hoạ trong bài hơi "run tay" như vẽ cọ */
const NS="http://www.w3.org/2000/svg",hid=document.createElementNS(NS,"svg");hid.setAttribute("width","0");hid.setAttribute("height","0");hid.setAttribute("aria-hidden","true");hid.style.cssText="position:absolute;width:0;height:0";
hid.innerHTML=`<defs><filter id="rough" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".022" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2"/></filter><filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .26  0 0 0 0 .12  0 0 0 .11 0"/></filter></defs>`;document.body.prepend(hid);
$$("article figure svg").forEach(s=>{const kids=[...s.children].filter(c=>!/^(defs|title|desc|style)$/i.test(c.localName));let run=[];const flush=()=>{if(!run.length)return;const g=document.createElementNS(NS,"g");g.setAttribute("filter","url(#rough)");run[0].before(g);run.forEach(n=>g.append(n));run=[]};
 kids.forEach(c=>{if(c.localName==="text"||c.querySelector&&c.querySelector("text"))flush();else run.push(c)});flush();
 const vb=(s.getAttribute("viewBox")||"0 0 900 340").split(/[ ,]+/).map(Number),r=document.createElementNS(NS,"rect");r.setAttribute("x",vb[0]);r.setAttribute("y",vb[1]);r.setAttribute("width",vb[2]);r.setAttribute("height",vb[3]);r.setAttribute("filter","url(#grain)");r.setAttribute("pointer-events","none");s.append(r)});
/* phóng to */
const lb=$("#lb");$$("figure svg,.hero-art").forEach(s=>{s.tabIndex=0;s.setAttribute("role","img");const open=()=>{const c=s.cloneNode(true);c.removeAttribute("tabindex");c.style.height="auto";c.style.maxHeight="92vh";lb.replaceChildren(c);lb.classList.add("on")};s.onclick=open;s.onkeydown=e=>e.key==="Enter"&&open()});
lb.onclick=()=>lb.classList.remove("on");addEventListener("keydown",e=>e.key==="Escape"&&lb.classList.remove("on"));
/* câu hỏi ôn tập */
const qs=$$(".q");let right=0,answered=0;const score=document.createElement("div");score.className="quiz-score";score.setAttribute("aria-live","polite");if(qs.length)qs[qs.length-1].after(score);
qs.forEach(q=>{const c=+q.dataset.a,bs=$$("button",q);bs.forEach((b,i)=>b.onclick=()=>{if(q.classList.contains("done"))return;q.classList.add("done");b.classList.add(i===c?"ok":"no");bs[c].classList.add("ok");answered++;if(i===c)right++;if(answered===qs.length){score.innerHTML=`<b>${right}/${qs.length}</b><span>${right===qs.length?"Xuất sắc! Bạn đã nắm chắc bài này.":right>=qs.length-2?"Tốt lắm! Đọc lại vài đoạn để chắc hơn nhé.":"Hãy đọc lại bài một lượt rồi thử lần nữa."}</span>`;score.classList.add("on")}})});

/* song ngữ: ẩn/hiện pinyin, nghĩa Việt, từ khóa; ghi chú luyện nói; đánh dấu từng phần */
(()=>{const art=$("article");if(!art||!$(".bi",art))return;const K="civ:bi:"+slug;let st={};try{st=JSON.parse(LS.getItem(K)||"{}")}catch(e){}
const save=()=>{try{LS.setItem(K,JSON.stringify(st))}catch(e){}};
const bar=document.createElement("div");bar.className="bi-bar";bar.innerHTML='<b>Hiển thị</b>';
[["py","Pinyin"],["vi","Tiếng Việt"],["kw","Từ khóa"]].forEach(([k,l])=>{const b=document.createElement("button");b.textContent=l;const on=()=>st["no_"+k]!==1;const ap=()=>{art.classList.toggle("no-"+k,!on());document.body.classList.toggle("no-"+k,!on());b.setAttribute("aria-pressed",on())};b.onclick=()=>{st["no_"+k]=on()?1:0;save();ap()};ap();bar.append(b)});
const first=$("section",art);if(first)first.before(bar);
$$("textarea.own",art).forEach(a=>{a.value=(st.own&&st.own[a.dataset.k])||"";a.oninput=()=>{st.own=st.own||{};st.own[a.dataset.k]=a.value;save()}});
$$("section[id]",art).forEach(sec=>{if(sec.id==="kiem-tra"||sec.id==="ghi-chu")return;const b=document.createElement("button");b.className="secdone";const link=$$(".toc a").find(a=>a.hash==="#"+sec.id);const set=()=>{const on=st.sec&&st.sec[sec.id];b.classList.toggle("on",!!on);b.textContent=on?"✓ Đã học phần này":"Đánh dấu đã học phần này";link&&link.classList.toggle("learned",!!on)};b.onclick=()=>{st.sec=st.sec||{};st.sec[sec.id]=!st.sec[sec.id];save();set()};set();sec.append(b)})})();

/* giọng đọc tiếng Trung (giống bài HSK2): chọn giọng zh-CN tốt nhất của trình duyệt, nhấn vào chữ Hán trong bảng từ vựng hoặc đoạn song ngữ để nghe */
(()=>{if(!("speechSynthesis"in window))return;let voices=[],female=[],cur=null;
const gender=n=>/Yunxi|Yunjian|Yunyang|Yunxia|Yunhao|Kangkang|Li-?mu/i.test(n)?"M":/Xiaoxiao|Xiaoyi|Xiaobei|Xiaoni|Xiaohan|Xiaomeng|Xiaomo|Xiaoxuan|Xiaorui|Xiaoshuang|Huihui|Yaoyao|Ting-?ting|Mei-?jia|Yu-?shu|Lili|Google|普通话/i.test(n)?"F":"";
const load=()=>{voices=speechSynthesis.getVoices().filter(v=>/^zh[-_]CN/i.test(v.lang)||/Mandarin|普通话|Putonghua/i.test(v.name));
 const rank=v=>{const n=v.name;let s=0;if(/Xiaoxiao/i.test(n))s+=100;else if(/Yunxi/i.test(n))s+=100;else if(/Xiaoyi|Yunjian|Yunyang|Yunxia/i.test(n))s+=90;if(/Natural|Online/i.test(n))s+=60;if(/Google/i.test(n))s+=50;if(/Premium|Enhanced|Siri/i.test(n))s+=40;if(/Tingting|Ting-Ting|Meijia/i.test(n))s+=20;if(!v.localService)s+=5;if(/Kangkang|Yaoyao|Huihui|Lili/i.test(n))s-=30;return s};
 voices.sort((a,b)=>rank(b)-rank(a));female=voices.filter(v=>gender(v.name)==="F");if(!female.length)female=voices.filter(v=>gender(v.name)==="");cur=female[0]||voices[0]||null};
speechSynthesis.onvoiceschanged=load;load();setTimeout(load,150);
let tip;const toast=m=>{if(!tip){tip=document.createElement("div");tip.setAttribute("role","status");tip.style.cssText="position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:99;background:#143F4F;color:#fff6e0;padding:9px 16px;border-radius:999px;font:600 13px 'Be Vietnam Pro',sans-serif;box-shadow:0 10px 24px -10px rgba(0,0,0,.5);transition:opacity .2s;opacity:0;pointer-events:none";document.body.append(tip)}tip.textContent=m;tip.style.opacity=1;clearTimeout(tip._t);tip._t=setTimeout(()=>tip.style.opacity=0,2600)};
let cnt=0;
window.civSpeak=(text,rate,el)=>{const s=(text||"").replace(/\s*[（(][^)）]*[)）]/g,"").replace(/\s*[\/／].*$/,"").trim();if(!/[㐀-鿿]/.test(s))return;
 speechSynthesis.cancel();$$(".speaking").forEach(x=>x.classList.remove("speaking"));
 const u=new SpeechSynthesisUtterance(s);u.lang="zh-CN";u.rate=rate||.85;if(cur)u.voice=cur;
 if(!voices.length&&++cnt<2)toast("Trình duyệt chưa có giọng tiếng Trung, Meow dùng giọng mặc định nha");
 if(el){el.classList.add("speaking");u.onend=u.onerror=()=>el.classList.remove("speaking")}
 speechSynthesis.speak(u)};
$$(".vocab td.hz").forEach(td=>{const txt=td.textContent;if(!/[㐀-鿿]/.test(txt))return;td.tabIndex=0;td.setAttribute("role","button");td.setAttribute("aria-label","Nghe phát âm: "+txt);td.title="Bấm để nghe";
 const go=()=>civSpeak(txt,.8,td);td.onclick=go;td.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go()}}});
$$(".bi .bz").forEach(p=>{const b=document.createElement("button");b.type="button";b.className="say";b.setAttribute("aria-label","Nghe đoạn này");b.title="Nghe đoạn này";b.textContent="🔊";const txt=p.textContent;b.onclick=()=>civSpeak(txt,.82,b);p.append(b)});
addEventListener("pagehide",()=>speechSynthesis.cancel())})();
/* hoàn thành */
const btn=$("#done"),set=()=>{const d=isDone(slug);btn.classList.toggle("done",d);btn.textContent=d?"✓ Đã hoàn thành bài này":"Đánh dấu đã đọc xong"};
btn.onclick=()=>{try{LS.setItem(KEY,isDone(slug)?"0":"1")}catch(e){}set()};set();
/* bài trước / sau */
const i=LESSONS.findIndex(l=>l[0]===slug),pn=$(".pn"),mk=(l,c,t)=>`<a class="${c}" href="${l[0]}.html"><small>${t}</small><span class="z">${l[1]}</span><span>${l[2].split(" · ")[0]}</span></a>`;
pn.innerHTML=(i>0?mk(LESSONS[i-1],"prev","← Bài trước"):"")+(i>=0&&i<LESSONS.length-1?mk(LESSONS[i+1],"next","Bài tiếp theo →"):"");
})();
