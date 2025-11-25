function makeBuble() {
  let clutter = "";

  for (let i = 1; i <= 96; i++) {
    let rn = Math.floor(Math.random() * 10);
    clutter += `<div class="bubble">${rn}</div>`;
  }

  document.querySelector("#panel2").innerHTML = clutter;
}

let timer = 60;

function runtimer() {
  countdown = setInterval(function () {
    if (timer > 0) {
      timer--;
      document.querySelector("#timerval").textContent = timer;
    } else {
      clearInterval(countdown);
    }
  }, 1000);
}
let rn2 = 0;
function getnewhit() {
  rn2 = Math.floor(Math.random() * 10);
  document.querySelector("#newhit").textContent = rn2;
}

let sscore = 0;
document.querySelector("#panel2").addEventListener("click", function (dets) {
  let task = Number(dets.target.textContent);
  if (task === rn2) {
    sscore += 10;
    document.querySelector("#iscore").textContent = sscore;
    getnewhit();
    makeBuble();
  }
});

getnewhit();
makeBuble();
runtimer();
