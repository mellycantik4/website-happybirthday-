// Password DDMM: tanggal dan bulan pada tanggal hadiah ini dibuat (27 Desember).
const PASSWORD = "2712";
const lockScreen=document.getElementById("lockScreen");
const birthdaySite=document.getElementById("birthdaySite");
document.getElementById("passwordForm").addEventListener("submit",e=>{
 e.preventDefault();
 const value=document.getElementById("passwordInput").value.trim();
 if(value===PASSWORD){lockScreen.classList.add("hidden");birthdaySite.classList.remove("hidden");window.scrollTo(0,0);}
 else{document.getElementById("passwordError").textContent="Hmm, belum tepat. Coba format tanggal dan bulan DDMM, ya. ♡";}
});

// Music button: browser baru memutar audio setelah interaksi pengguna.
const music=document.getElementById("birthdayMusic"),musicButton=document.getElementById("musicButton");
musicButton.addEventListener("click",async()=>{
 if(music.paused){try{await music.play();musicButton.textContent="♫ Musik aktif";}catch{musicButton.textContent="Musik belum tersedia";}}
 else{music.pause();musicButton.textContent="♫ Musik";}
});

// Tabs
const tabs=document.querySelectorAll(".tab");
const panels={candle:document.getElementById("candleGame"),quiz:document.getElementById("quizGame"),memory:document.getElementById("memoryGame"),fortune:document.getElementById("fortuneGame")};
tabs.forEach(tab=>tab.addEventListener("click",()=>{
 tabs.forEach(t=>t.classList.toggle("active",t===tab));
 Object.entries(panels).forEach(([key,panel])=>panel.classList.toggle("hidden",key!==tab.dataset.tab));
}));

// Tiup lilin
const cake=document.getElementById("cake");
document.getElementById("blowButton").addEventListener("click",()=>{
 cake.classList.add("blown");
 document.getElementById("candleResult").textContent="Yeay! Semoga harapan baikmu menemukan jalannya. ✨";
});
document.getElementById("relightButton").addEventListener("click",()=>{
 cake.classList.remove("blown");
 document.getElementById("candleResult").textContent="Lilin dinyalakan lagi. Jangan lupa satu harapan lagi! ♡";
});

// Birthday quiz
const questions=[
 {q:"Apa hadiah terbaik yang bisa kamu berikan untuk dirimu sendiri?",a:["Terus membandingkan diri","Waktu untuk istirahat dan bertumbuh","Memaksa diri selalu sempurna"],c:1,why:"Benar! Kamu juga pantas diperlakukan dengan baik oleh dirimu sendiri."},
 {q:"Kalau rencana masa depan berubah, apa yang bisa dilakukan?",a:["Menyerah selamanya","Menganggap diri gagal","Menyusun langkah baru dan mencoba lagi"],c:2,why:"Perubahan arah bukan berarti perjalananmu selesai."},
 {q:"Apa yang paling penting saat bertambah usia?",a:["Belajar, bersyukur, dan bertumbuh","Harus selalu menyenangkan semua orang","Tidak boleh pernah salah"],c:0,why:"Semoga usia baru membawa banyak ruang untuk tumbuh."},
 {q:"Kalau teman ulang tahun, ucapan paling tulus adalah...",a:["Semoga cepat tua","Semoga sehat, bahagia, dan dimudahkan langkahnya","Traktir dulu baru didoakan"],c:1,why:"Aamiin untuk doa-doa baik itu. Dan semoga traktirannya sukarela. 😆"}
];
let qIndex=0,qScore=0,qAnswered=false,qDone=false;
const qQuestion=document.getElementById("quizQuestion"),qAnswers=document.getElementById("quizAnswers"),qResult=document.getElementById("quizResult"),qNext=document.getElementById("quizNext");
function showQuestion(){
 qAnswered=false;qDone=false;qNext.disabled=true;qNext.textContent="Berikutnya →";
 document.getElementById("quizProgress").textContent=`Pertanyaan ${qIndex+1} dari ${questions.length}`;
 const item=questions[qIndex];qQuestion.textContent=item.q;qAnswers.innerHTML="";qResult.textContent="";
 item.a.forEach((answer,i)=>{
  const b=document.createElement("button");b.className="answer";b.textContent=answer;b.type="button";
  b.addEventListener("click",()=>{
   if(qAnswered)return;qAnswered=true;if(i===item.c)qScore++;
   [...qAnswers.children].forEach((el,j)=>{el.disabled=true;if(j===item.c)el.classList.add("good");else if(j===i)el.classList.add("bad");});
   qResult.textContent=(i===item.c?"Tepat sekali! ":"Tidak apa-apa, ini cuma kuis. ")+item.why;qNext.disabled=false;
  });qAnswers.appendChild(b);
 });
}
showQuestion();
qNext.addEventListener("click",()=>{
 if(!qAnswered)return;
 if(qDone){qIndex=0;qScore=0;showQuestion();return;}
 if(qIndex<questions.length-1){qIndex++;showQuestion();}
 else{qDone=true;qQuestion.textContent=`Skor kamu ${qScore}/${questions.length} 🎉`;qAnswers.innerHTML="";qResult.textContent="Terima kasih sudah bermain! Semoga hari ulang tahunmu semanis usaha kamu menjawab kuis ini.";qNext.textContent="Main lagi ↻";qNext.disabled=false;}
});

// Memory match
const symbols=["🎂","🎈","🌷","⭐","🎂","🎈","🌷","⭐"];
let first=null,freeze=false,pairs=0,moves=0;
function initMemory(){
 const grid=document.getElementById("memoryGrid");grid.innerHTML="";first=null;freeze=false;pairs=0;moves=0;document.getElementById("memoryResult").textContent="Pasangan ditemukan: 0 dari 4";
 [...symbols].sort(()=>Math.random()-.5).forEach(sym=>{
  const b=document.createElement("button");b.className="memory-card";b.type="button";b.textContent="?";b.dataset.symbol=sym;
  b.addEventListener("click",()=>{
   if(freeze||b.classList.contains("open")||b.classList.contains("done"))return;
   b.textContent=sym;b.classList.add("open");
   if(!first){first=b;return;}
   moves++;
   if(first.dataset.symbol===b.dataset.symbol){
    first.classList.remove("open");b.classList.remove("open");first.classList.add("done");b.classList.add("done");pairs++;first=null;
    document.getElementById("memoryResult").textContent=pairs===4?`Semuanya ketemu dalam ${moves} langkah! Kamu jago! 🏆`:`Pasangan ditemukan: ${pairs} dari 4`;
   }else{
    freeze=true;const old=first;first=null;
    setTimeout(()=>{old.classList.remove("open");b.classList.remove("open");old.textContent="?";b.textContent="?";freeze=false;},750);
   }
  });grid.appendChild(b);
 });
}
initMemory();document.getElementById("memoryReset").addEventListener("click",initMemory);

// Surprise gift messages
const fortunes=[
 "Semoga hal-hal yang kamu doakan diam-diam datang dalam waktu terbaik. 🌷",
 "Kamu tidak harus punya semuanya hari ini. Pelan-pelan juga tetap maju. 🌱",
 "Semoga selalu ada orang yang mendengarkanmu tanpa buru-buru menghakimi. 🤍",
 "Kamu layak merasakan bahagia yang sederhana dan tulus. ☀️",
 "Semoga setiap usaha baikmu menemukan hasil yang baik pula. ✨",
 "Jangan lupa merayakan dirimu, bahkan untuk kemajuan yang kecil. 🎀"
];
function resetGifts(){
 document.querySelectorAll(".gift").forEach((g,i)=>{g.disabled=false;g.textContent=["🎁","🎀","💝"][i];g.dataset.message=fortunes[Math.floor(Math.random()*fortunes.length)];});
 document.getElementById("fortuneResult").textContent="Pilih satu, jangan intip punya sebelah. Hehe.";
}
document.querySelectorAll(".gift").forEach(g=>g.addEventListener("click",()=>{
 if(g.disabled)return;g.disabled=true;g.textContent="💌";document.getElementById("fortuneResult").textContent=g.dataset.message;
}));
document.getElementById("fortuneReset").addEventListener("click",resetGifts);resetGifts();

// Birthday jokes
const jokes=[
 "Kenapa lilin ulang tahun tidak pernah kesepian? Karena selalu ada yang meniupkan semangat. 😭",
 "Apa bedanya kamu dan kalender? Kalender punya tanggal merah, kamu punya hari spesial sendiri. 😎",
 "Ulang tahun itu seperti update aplikasi: versi baru, semoga bug lama makin berkurang. 😂",
 "Jangan takut bertambah usia. Kue saja makin matang malah makin enak. 🎂",
 "Apa doa paling pendek hari ini? Semoga bahagia, sehat, dan kuota selalu ada. Aamiin. 🤣"
];
document.getElementById("randomJoke").addEventListener("click",()=>{
 document.getElementById("jokeBox").textContent=jokes[Math.floor(Math.random()*jokes.length)];
});
