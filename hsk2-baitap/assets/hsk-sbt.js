/* Engine bài tập SBT (theme Meow Meow) — render window.LESSON, chấm điểm, hiện đáp án, gửi kết quả. */
(function(){
var L=window.LESSON,C=window.HSK_CONFIG||{},KEY="hsk-sbt:"+(C.course||"")+":"+L.n,S={};
try{S=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function norm(x){return String(x==null?"":x).replace(/[\s\u3000（）()。，,.]/g,"").toLowerCase()}
function okFill(it,v){return [].concat(it.ans).some(function(a){return norm(a)===norm(v)})}
function shown(a){return [].concat(a)[0]}
function circ(pc){var r=48,c=2*Math.PI*r,off=c*(1-pc/100);return'<svg viewBox="0 0 110 110"><circle class="bg" cx="55" cy="55" r="'+r+'"/><circle class="fg" cx="55" cy="55" r="'+r+'" stroke-dasharray="'+c+'" stroke-dashoffset="'+off+'"/></svg><b>'+pc+'%</b>'}

var root=el("div","sbt");document.body.appendChild(root);

function totalItems(){var n=0;(L.sections||[]).forEach(function(sec){(sec.parts||[]).forEach(function(p){if(p.type==="listen")return;(p.items||[]).forEach(function(it){if(it.ans!=null)n++})})});return n}
function answeredCount(){var n=0;(L.sections||[]).forEach(function(sec){(sec.parts||[]).forEach(function(p){if(p.type==="listen")return;var pid=p.id||("p"+p.num);(p.items||[]).forEach(function(it,i){if(it.ans==null)return;var g=S[pid+"."+i];if(g!=null&&String(g).trim()!=="")n++})})});return n}

function collect(){var rows=[],score=0;
 (L.sections||[]).forEach(function(sec){(sec.parts||[]).forEach(function(p){
  if(p.type==="listen")return;var pid=p.id||("p"+p.num);
  (p.items||[]).forEach(function(it,i){if(it.ans==null)return;
   var key=pid+"."+i,g=S[key]||"",ok=p.type==="fill"?okFill(it,g):g===it.ans;if(ok)score++;
   rows.push({id:pid+"."+(i+1),q:it.num||(i+1),given:g,correct:shown(it.ans),ok:ok})})})});
 return {rows:rows,score:score,total:rows.length}}

function updateProg(){
 var tot=totalItems(),ans=answeredCount(),pc=tot?Math.round(ans*100/tot):0;
 var bar=document.querySelector(".dock .bar i"),lab=document.querySelector(".dock .prog span b"),tb=document.querySelector(".tb-prog");
 if(bar)bar.style.width=pc+"%";
 if(lab)lab.textContent=ans+"/"+tot;
 if(tb)tb.textContent=ans+"/"+tot;
}

function render(){
 root.innerHTML="";var done=!!S._sub;

 /* Top bar */
 var top=el("div","topbar");
 top.innerHTML='<div class="wrap tb"><a class="tb-back" href="'+(C.backHref||"index.html")+'">← Danh sách</a><div class="tb-title"><i>'+L.n+'</i> Bài '+L.n+' · HSK2</div><div class="tb-right"><span class="tb-prog">'+answeredCount()+"/"+totalItems()+'</span></div></div>';
 root.appendChild(top);

 var wrap=el("div","wrap");root.appendChild(wrap);

 /* Hero */
 var hero=el("div","hero");
 hero.innerHTML='<div class="stamp"><small>BÀI</small><b>'+L.n+'</b></div><div><div class="kick">Sổ tay luyện tập · New HSK 2</div><h1 class="zh">'+L.zh+'</h1><p>'+L.vi+'</p><div class="meta"><span class="chip">Nghe · Đọc · Viết</span></div></div>';
 wrap.appendChild(hero);

 /* TOC */
 var toc=el("nav","toc");
 (L.sections||[]).forEach(function(sec,si){
  var label=(sec.zh||"").replace(/^[\d一二三四五六七八九十、.\s]+/,"").slice(0,18);
  var a=el("a","",(si+1)+". "+label);
  a.href="#sec"+si;toc.appendChild(a)});
 wrap.appendChild(toc);

 /* Student card */
 var who=el("div","who card");
 who.innerHTML='<h2>Thông tin học viên</h2><label>Họ và tên<input id="stName" placeholder="Nhập họ tên của bạn"></label><label>Lớp (nếu có)<input id="stClass" placeholder="VD: HSK2-K5"></label>';
 wrap.appendChild(who);
 var nm=who.querySelector("#stName"),cl=who.querySelector("#stClass");
 nm.value=S._name||"";cl.value=S._class||"";
 nm.oninput=function(){S._name=nm.value;save()};cl.oninput=function(){S._class=cl.value;save()};
 if(done)nm.disabled=cl.disabled=true;

 /* Result */
 if(done){
  var r=S._sub,pc=Math.round(r.score*100/r.total),low=pc<60;
  var res=el("div","result card"+(low?" low":""));
  res.innerHTML='<div class="ring">'+circ(pc)+'</div><div><h2>'+(pc>=80?"Xuất sắc! 🎉":pc>=60?"Khá tốt!":"Cố lên nhé!")+'</h2><p>'+r.score+' / '+r.total+' câu đúng</p><div class="st"><span>'+r.name+(r.className?" · "+r.className:"")+'</span><span>Bài '+r.lesson+'</span></div><div class="sendbox"></div></div>';
  wrap.appendChild(res);
  showSend(r);
 }

 /* Sections */
 (L.sections||[]).forEach(function(sec,si){
  var s=el("section","sec");s.id="sec"+si;
  var sh=el("div","sh");
  sh.innerHTML='<div class="si">'+(si+1)+'</div><div><h2 class="zh">'+sec.zh+'</h2><small>'+sec.vi+'</small></div>';
  s.appendChild(sh);

  if(sec.track){
   var au=el("div","audio card");
   var src=(C.audioDir?C.audioDir(L.n):"audio/bai"+L.n+"/")+sec.track+(C.audioExt||".mp3");
   au.innerHTML='<div class="ic">🎧</div><div><b>Nghe audio</b><span>Bấm play · mỗi câu nghe 2 lần</span></div>';
   var a=el("audio");a.controls=true;a.preload="none";a.src=src;au.appendChild(a);
   s.appendChild(au);
  }

  (sec.parts||[]).forEach(function(p){
   var d=el("div","pt card");
   var ph=el("div","ph");
   ph.innerHTML='<div class="pz">'+(p.num?p.num+". ":"")+p.zh+'</div><div class="pv">'+p.vi+'</div>';
   d.appendChild(ph);

   var pid=p.id||("p"+p.num);
   if(p.type==="listen"){
    var g=el("div","cells");g.style.gridTemplateColumns="repeat("+(p.cols||4)+",1fr)";
    (p.cells||[]).forEach(function(c){g.appendChild(el("div","cell",c))});d.appendChild(g);
   }else (p.items||[]).forEach(function(it,i){
    var key=pid+"."+i,row=el("div","item"),given=S[key];
    if(given!=null&&String(given).trim()!=="")row.classList.add("done");
    if(done&&it.ans!=null){
     var isOk=p.type==="fill"?okFill(it,given):given===it.ans;
     row.classList.add(isOk?"ok":"bad");
    }

    var qn=el("div","qn",String(it.num||(i+1)));row.appendChild(qn);
    var qb=el("div","qb");

    if(p.type==="fill"){
     var f=el("div","fill");
     if(it.pre)f.appendChild(el("span","",it.pre));
     var inp=el("input");inp.type="text";inp.autocomplete="off";inp.value=given||"";
     if(done){inp.disabled=true;inp.className=okFill(it,given)?"ok":"bad"}
     else inp.oninput=function(){S[key]=inp.value;save();row.classList.toggle("done",!!inp.value.trim());updateProg()};
     f.appendChild(inp);
     if(it.post)f.appendChild(el("span","",it.post));
     qb.appendChild(f);
     if(done&&it.ans!=null){
      var ok=okFill(it,given);
      qb.appendChild(el("div","fb "+(ok?"y":"n"),ok?'<b>✓ Đúng</b>':'<b>✗ Sai</b> · Đáp án: <span class="zh">'+shown(it.ans)+'</span>'));
     }
    }else if(p.type==="choice"){
     if(it.q){
      var ln=el("div","ln ask");ln.innerHTML=it.q;qb.appendChild(ln);
     }
     if(it.img){var im=el("img","pic");im.src=it.img;im.alt="";qb.appendChild(im)}
     var usePills=!!(it.img&&!it.q)||(it.opts&&it.opts.every(function(op){
      var t=(op.html||"").replace(/<[^>]+>/g,"").replace(/\s+/g,"").trim();
      return t.length<=4||t===op.k||(t.indexOf(op.k)===0&&t.length<=op.k.length+4);
     }));
     var o=el("div","opts"+(usePills?" pills":""));
     if(it.opts&&it.opts.length>=5)o.classList.add("wide");
     (it.opts||[]).forEach(function(op){
      var cls="opt"+(given===op.k?" on":"")+(usePills?" pill":"");
      if(done&&it.ans!=null){if(op.k===it.ans)cls+=" right";else if(given===op.k)cls+=" wrong"}
      var b=el("button",cls);b.type="button";
      var plain=(op.html||"").replace(/<[^>]+>/g,"").replace(/\u3000/g," ").trim();
      if(usePills && (plain===op.k || plain.replace(/\s/g,"")===op.k || !plain || plain.length<=2)){
        b.innerHTML='<span class="k">'+op.k+'</span>';
      }else if(usePills && plain.indexOf(op.k)===0){
        var rest=plain.slice(op.k.length).trim();
        b.innerHTML='<span class="k">'+op.k+'</span>'+(rest?'<span class="c"><span class="zh">'+rest+'</span></span>':'');
      }else{
        /* strip leading letter from zh/html when .k already shows it */
        var html=op.html||('<span class="zh">'+op.k+'</span>');
        html=html.replace(new RegExp('(<span class="zh">)'+op.k+'\\s*','i'),'$1');
        b.innerHTML='<span class="k">'+op.k+'</span><span class="c">'+html+'</span>';
      }
      if(done)b.disabled=true;
      else b.onclick=function(){S[key]=op.k;save();[].forEach.call(o.children,function(x){x.classList.remove("on")});b.classList.add("on");row.classList.add("done");updateProg()};
      o.appendChild(b);
     });
     qb.appendChild(o);
     if(done&&it.ans!=null){
      var ok=given===it.ans;
      qb.appendChild(el("div","fb "+(ok?"y":"n"),ok?'<b>✓ Đúng</b>':'<b>✗ '+(given?"Sai":"Chưa chọn")+'</b> · Đáp án: <b>'+it.ans+'</b>'));
     }
    }
    if(done&&it.tr){
     var tr=el("details","tr");tr.innerHTML="<summary>Lời thoại / giải thích</summary><div>"+it.tr+"</div>";qb.appendChild(tr);
    }
    row.appendChild(qb);d.appendChild(row);
   });
   s.appendChild(d);
  });
  wrap.appendChild(s);
 });

 /* Dock */
 var dock=el("div","dock");
 var tot=totalItems(),ans=answeredCount(),pc=tot?Math.round(ans*100/tot):0;
 dock.innerHTML='<div class="wrap"><div class="prog"><span>Tiến độ · <b>'+ans+'/'+tot+'</b></span><div class="bar"><i style="width:'+pc+'%"></i></div></div>'+(done?'<button class="btn ghost" id="btnReset">Làm lại</button>':'<button class="btn" id="btnSubmit">Nộp bài</button>')+'</div>';
 root.appendChild(dock);
 if(!done)document.getElementById("btnSubmit").onclick=submit;
 else document.getElementById("btnReset").onclick=function(){if(confirm("Xoá toàn bộ bài đã làm để làm lại?")){var n=S._name,c=S._class;S={_name:n,_class:c};save();render();scrollTo(0,0)}};

 /* TOC highlight on scroll */
 var links=[].slice.call(toc.querySelectorAll("a"));
 function hl(){var y=scrollY+100,cur=null;links.forEach(function(a){var t=document.querySelector(a.getAttribute("href"));if(t&&t.offsetTop<=y)cur=a});links.forEach(function(a){a.classList.toggle("on",a===cur)})}
 addEventListener("scroll",hl,{passive:true});hl();
}

function submit(){
 if(!(S._name||"").trim()){alert("Nhập họ và tên trước khi nộp bài nhé.");var i=document.getElementById("stName");i.focus();i.scrollIntoView({block:"center"});return}
 var c=collect(),un=c.rows.filter(function(x){return !x.given}).length;
 if(un&&!confirm("Còn "+un+" câu chưa làm. Vẫn nộp bài?"))return;
 S._sub={course:C.course||"HSK2",lesson:L.n,lessonTitle:L.zh,name:S._name.trim(),className:(S._class||"").trim(),score:c.score,total:c.total,percent:Math.round(c.score*100/c.total),submittedAt:new Date().toISOString(),answers:c.rows,sent:false};
 save();render();scrollTo(0,0);
 try{window.dispatchEvent(new CustomEvent("hsk-submit",{detail:S._sub}))}catch(e){}
 send(S._sub);
}

function getSb(){
  if(window.supabaseClient) return window.supabaseClient;
  if(window.supabase && window.supabase.auth) return window.supabase;
  return null;
}
function send(r){var box=document.querySelector(".sendbox");
 if(box)box.innerHTML="Đang gửi kết quả cho giáo viên…";
 var sb=getSb();
 if(sb){
  var wrong=(r.answers||[]).filter(function(x){return !x.ok}).map(function(x){return x.q+"("+(x.given||"–")+"→"+x.correct+")"}).join(", ");
  var row={
   course:r.course||"HSK2",
   lesson:r.lesson,
   lesson_title:r.lessonTitle||"",
   student_name:r.name,
   class_name:r.className||"",
   score:r.score,
   total:r.total,
   percent:r.percent,
   answers:r.answers,
   wrong_summary:wrong,
   submitted_at:r.submittedAt||new Date().toISOString()
  };
  sb.auth.getSession().then(function(res){
   if(res.data&&res.data.session) row.user_id=res.data.session.user.id;
   return sb.from("hsk_submissions").insert(row);
  }).then(function(res){
   if(res&&res.error){r.sent=false;showSend(r,true);console.warn("supabase insert",res.error);return}
   r.sent=true;S._sub=r;save();showSend(r);
  }).catch(function(e){r.sent=false;showSend(r,true);console.warn(e)});
  return;
 }
 if(C.submitUrl){
  fetch(C.submitUrl,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(r)})
   .then(function(){r.sent=true;S._sub=r;save();showSend(r)}).catch(function(){r.sent=false;showSend(r,true)});
  return;
 }
 showSend(r);
}

function showSend(r,failed){var box=document.querySelector(".sendbox");if(!box)return;box.innerHTML="";
 if(r.sent){box.appendChild(el("div","ok","✓ Đã gửi kết quả cho giáo viên."));return}
 var hasAuto=!!(getSb()||C.submitUrl);
 box.appendChild(el("div","warn",failed?"Gửi tự động thất bại. Bạn có thể gửi lại hoặc dùng cách dưới đây.":(hasAuto?"Chưa gửi kết quả.":"Chưa cấu hình gửi tự động — gửi kết quả cho giáo viên bằng một trong các cách sau:")));
 var bar=el("div","row");
 if(hasAuto){var b=el("button","btn","Gửi lại");b.onclick=function(){send(r)};bar.appendChild(b)}
 var lines=["Họ tên: "+r.name+(r.className?" ("+r.className+")":""),r.course+" · Bài "+r.lesson+" "+r.lessonTitle,"Điểm: "+r.score+"/"+r.total+" ("+r.percent+"%)","Câu sai: "+(r.answers.filter(function(x){return !x.ok}).map(function(x){return x.q+"("+(x.given||"–")+"→"+x.correct+")"}).join(", ")||"không có")].join("\n");
 var m=el("a","btn","Gửi email");m.href="mailto:"+(C.teacherEmail||"")+"?subject="+encodeURIComponent("["+r.course+"] Bài "+r.lesson+" - "+r.name+" - "+r.score+"/"+r.total)+"&body="+encodeURIComponent(lines);bar.appendChild(m);
 var cp=el("button","btn","Sao chép");cp.onclick=function(){(navigator.clipboard?navigator.clipboard.writeText(lines):Promise.reject()).then(function(){cp.textContent="Đã chép ✓"},function(){prompt("Sao chép kết quả:",lines)})};bar.appendChild(cp);
 var dl=el("button","btn","Tải file");dl.onclick=function(){var a=el("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(r,null,2)],{type:"application/json"}));a.download="ketqua-"+r.course+"-bai"+r.lesson+"-"+r.name.replace(/\s+/g,"_")+".json";a.click()};bar.appendChild(dl);
 box.appendChild(bar);
}

render();
})();
