(function(){
"use strict";
var $=function(id){return document.getElementById(id);};
var LS_SET="tousi048.settings",LS_HIST="tousi048.history";
var current=null; // {name,size,img,width,height,dataUrl}
function msg(t,kind){var m=$("msg");m.textContent=t;m.className=kind||"";if(!t)m.style.display="none";else m.style.display="block";}
function fmtBytes(b){if(b<1024)return b+" B";if(b<1048576)return (b/1024).toFixed(1)+" KB";return (b/1048576).toFixed(2)+" MB";}
function saveSettings(){try{localStorage.setItem(LS_SET,JSON.stringify({format:$("format").value,quality:$("quality").value,resize:$("resize").value,maxW:$("maxW").value}));}catch(e){}}
function loadSettings(){try{var s=JSON.parse(localStorage.getItem(LS_SET)||"null");if(!s)return;
 if(s.format)$("format").value=s.format;if(s.quality)$("quality").value=s.quality;
 if(s.resize)$("resize").value=s.resize;if(s.maxW!==undefined)$("maxW").value=s.maxW;}catch(e){}}
function syncLabels(){$("qVal").textContent=$("quality").value+"%";$("rVal").textContent=$("resize").value+"%";}
function history(){try{return JSON.parse(localStorage.getItem(LS_HIST)||"[]");}catch(e){return[];}}
function renderHistory(){var h=history();$("histEmpty").hidden=h.length>0;$("histTable").hidden=h.length===0;
 $("histBody").innerHTML=h.slice().reverse().map(function(x){return "<tr><td>"+escapeHtml(x.name)+"</td><td>"+fmtBytes(x.before)+"</td><td>"+fmtBytes(x.after)+"</td><td>"+x.savedPct+"%</td><td>"+escapeHtml(x.when)+"</td></tr>";}).join("");}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function setCurrent(name,size,dataUrl){
 var img=new Image();
 img.onload=function(){current={name:name,size:size,img:img,width:img.naturalWidth||img.width,height:img.naturalHeight||img.height,dataUrl:dataUrl};
  $("beforeImg").src=dataUrl;
  $("beforeCap").innerHTML="<strong>Original</strong><br>"+escapeHtml(name)+"<br>"+current.width+" × "+current.height+" px · "+fmtBytes(size);
  $("empty").hidden=true;$("result").hidden=false;$("compressBtn").disabled=false;
  $("afterCap").innerHTML="<strong>Compressed</strong><br>Press “Compress image”.";
  msg("Image loaded: "+name+" ("+fmtBytes(size)+"). Adjust settings, then compress.","ok");};
 img.onerror=function(){msg("That file could not be decoded as an image. Try a JPG, PNG or WebP file.","err");};
 img.src=dataUrl;
}
function handleFile(file){
 if(!file){msg("No file selected.","err");return;}
 if(file.type&&file.type.indexOf("image/")!==0){msg("“"+file.name+"” is not an image file ("+(file.type||"unknown type")+"). Choose an image.","err");return;}
 if(file.size>25*1024*1024){msg("File is "+fmtBytes(file.size)+" — over the 25 MB limit.","err");return;}
 if(file.size===0){msg("That file is empty (0 bytes).","err");return;}
 var r=new FileReader();
 r.onload=function(){setCurrent(file.name,file.size,r.result);};
 r.onerror=function(){msg("Could not read that file.","err");};
 r.readAsDataURL(file);
}
function compress(){
 if(!current){msg("Load an image first.","err");return;}
 var quality=parseInt($("quality").value,10),resize=parseInt($("resize").value,10),maxW=parseInt($("maxW").value,10);
 if(isNaN(quality)||quality<5||quality>100){msg("Quality must be between 5 and 100.","err");return;}
 if(isNaN(resize)||resize<10||resize>100){msg("Resize must be between 10% and 100%.","err");return;}
 if(isNaN(maxW)||maxW<0||maxW>10000){msg("Max width must be 0 (no limit) or up to 10000 px.","err");return;}
 var w=Math.max(1,Math.round(current.width*resize/100)),h=Math.max(1,Math.round(current.height*resize/100));
 if(maxW>0&&w>maxW){h=Math.max(1,Math.round(h*maxW/w));w=maxW;}
 var canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
 var ctx=canvas.getContext("2d");
 if(!ctx){msg("Canvas is not available in this browser.","err");return;}
 if($("format").value==="image/jpeg"){ctx.fillStyle="#ffffff";ctx.fillRect(0,0,w,h);}
 ctx.drawImage(current.img,0,0,w,h);
 var format=$("format").value;
 var done=function(blob){
   if(!blob){msg("Compression failed — this browser may not support "+format+". Try JPEG.","err");return;}
   var url=URL.createObjectURL(blob);
   $("afterImg").src=url;
   var saved=current.size-blob.size,pct=current.size?Math.round(saved/current.size*1000)/10:0;
   $("afterCap").innerHTML="<strong>Compressed</strong><br>"+w+" × "+h+" px · "+fmtBytes(blob.size)+" · "+format.replace("image/","").toUpperCase()+" q"+quality;
   $("stBefore").textContent=fmtBytes(current.size);$("stAfter").textContent=fmtBytes(blob.size);
   $("stSaved").textContent=(saved>=0?fmtBytes(saved)+" ("+pct+"%)":"−"+fmtBytes(-saved)+" (larger!)");
   $("stRatio").textContent=blob.size?(current.size/blob.size).toFixed(2)+" : 1":"—";
   var ext=format==="image/png"?"png":format==="image/webp"?"webp":"jpg";
   var dl=$("download");dl.href=url;dl.download=current.name.replace(/\.[^.]+$/,"")+"-compressed."+ext;
   dl.textContent="Download compressed image ("+fmtBytes(blob.size)+")";
   var hist=history();hist.push({name:current.name,before:current.size,after:blob.size,savedPct:pct,when:new Date().toLocaleString()});
   try{localStorage.setItem(LS_HIST,JSON.stringify(hist.slice(-30)));}catch(e){}
   renderHistory();saveSettings();
   msg(saved>=0?"Done — saved "+fmtBytes(saved)+" ("+pct+"%).":"Warning: output is larger than the original. Lower the quality or resize more.",saved>=0?"ok":"err");
 };
 if(canvas.toBlob)canvas.toBlob(done,format,quality/100);
 else{var du=canvas.toDataURL(format,quality/100);done(new Blob([du],{type:format}));}
}
function makeSample(){
 var c=document.createElement("canvas");c.width=960;c.height=600;var x=c.getContext("2d");
 if(!x){msg("Canvas is not available in this browser.","err");return;}
 var g=x.createLinearGradient(0,0,960,600);g.addColorStop(0,"#0ea5e9");g.addColorStop(.55,"#f59e0b");g.addColorStop(1,"#b91c1c");
 x.fillStyle=g;x.fillRect(0,0,960,600);
 for(var i=0;i<260;i++){x.fillStyle="rgba(255,255,255,"+(Math.random()*.35)+")";x.beginPath();x.arc(Math.random()*960,Math.random()*600,Math.random()*26+3,0,7);x.fill();}
 x.fillStyle="#fff";x.font="bold 52px Verdana";x.fillText("TOUSI sample photo",60,320);
 x.font="26px Verdana";x.fillText("Generated locally — compress me",62,362);
 var url=c.toDataURL("image/png");
 var bytes=Math.round((url.length-22)*3/4);
 setCurrent("sample-photo.png",bytes,url);
}
// events
var drop=$("drop"),fileInput=$("file");
drop.addEventListener("click",function(){fileInput.click();});
drop.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();fileInput.click();}});
["dragover","dragenter"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.add("over");});});
["dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.remove("over");});});
drop.addEventListener("drop",function(e){var f=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0];handleFile(f);});
fileInput.addEventListener("change",function(){handleFile(fileInput.files[0]);fileInput.value="";});
$("sampleBtn").addEventListener("click",makeSample);
$("compressBtn").addEventListener("click",compress);
$("resetBtn").addEventListener("click",function(){current=null;$("empty").hidden=false;$("result").hidden=true;$("compressBtn").disabled=true;msg("","");});
$("clearHist").addEventListener("click",function(){try{localStorage.removeItem(LS_HIST);}catch(e){}renderHistory();msg("History cleared.","ok");});
["quality","resize"].forEach(function(id){$(id).addEventListener("input",function(){syncLabels();saveSettings();});});
["format","maxW"].forEach(function(id){$(id).addEventListener("change",saveSettings);});
loadSettings();syncLabels();renderHistory();
window.__tousi048={compress:compress,makeSample:makeSample,handleFile:handleFile,getCurrent:function(){return current;}};
})();
