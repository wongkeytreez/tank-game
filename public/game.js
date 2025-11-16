document.getElementById("body").style.position = "fixed";
const canvass = document.getElementById("canvas");
const ctx = canvass.getContext("2d");
console.log(JSON.parse('{"players":["hi"]}'));
let myid = "";
let myname = "";
let scofbutton = [0, 0, 0];

let sinceupgrd = 0;
let spin = 0;

CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
  if (w < 2 * r) r = w / 2;
  if (h < 2 * r) r = h / 2;
  this.beginPath();
  this.moveTo(x + r, y);
  this.arcTo(x + w, y, x + w, y + h, r);
  this.arcTo(x + w, y + h, x, y + h, r);
  this.arcTo(x, y + h, x, y, r);
  this.arcTo(x, y, x + w, y, r);
  this.closePath();
  return this;
};

var myno = "NaN";
var players = {
  x: [],
  y: [],
  name: [],
  fasing: [],
  topdir: [],
  team: [],
  type: [],
  lives: [],
  gname: [],
};
var gameabletostart = 0;
var yacel = 1;
var xacel = 0;
var acel = 0;
let maintank = [];
let shapes = { x: [], y: [], type: [], dir: [] };
var facing = 0;
var topdir = 0;
var mousex;
var mousey;
var lastshot = 0;
var iwanttoshoot = 0;
var dart;
let canhei2 = canvas.height / 2;
let canwid2 = canvas.width / 2;
let canhei = canvas.height;
let canwid = canvas.width;
var start = 0;
var keys = [];
let tick = 0;
var lastservertick = 0;
var changedtype = 0;
let socket;
var concheck = 1;
controlz();
document.addEventListener("mousemove", () => {
  mousex = event.clientX - (window.innerWidth - canwid) / 2;
  mousey = event.clientY - (window.innerHeight - canhei) / 2;
});

function ticks() {
  if (start == 1) {
    if (socket) {
      if (socket.connected === false && concheck == 1) {
        socket = io.connect();
        console.log(socket.connected);
        concheck = 0;
        start = 1;
      } else if (socket.connected === true) {
        concheck = 1;
      }
    }
    if (!socket) {
      concheck = 0;
      socket = io.connect();
      start = 1;
    }

    tickhappenin = 0;
    splitvars(recivemesage("returnvars"));
    if (players[myno] && myno !== null) myid = players[myno].name;

    if (gameabletostart && players[myno].lives !== null) {
      if (socket.connected) {
        //questionable
        sinceupgrd += 0.01;

        if (sinceupgrd > tanksupgrade(players[myno].type).length) {
          sinceupgrd -= 1;
        }
        //dont need
        spin += 0.001;
        if (spin > 6.282) {
          spin = 0;
        }
        if (tickhappenin) {
          tick++;
          artforplayers(players[myno].type);

          if (tick > 2000) {
            tick = 0;
            lastshot = lastshot - 2001;
          }

          bagkround();
          drawupgrades(tanksupgrade(players[myno].type));
          drawplayers();
          dodarts();
          drawshapes();

          facing = players[myno].fasing;

          if (facing < facetowardes(0, 0, xacel, yacel, "r")) {
            var lessthenf = facetowardes(0, 0, xacel, yacel, "r") - facing;
          } else {
            var lessthenf = facing - facetowardes(0, 0, xacel, yacel, "r");
          }
          if (Math.abs(lessthenf) > 0.05) {
            if (xacel == 0 && yacel == 0) {
            } else {
              facing +=
                changefaceing(facing, facetowardes(0, 0, xacel, yacel, "r")) *
                (acel / 200);
            }
          } else {
            facing = facetowardes(0, 0, xacel, yacel, "r");
          }
          if (facing < 0) {
            facing = 6.28;
          }
          if (facing > 6.28) {
            facing = 0;
          }

          topdir = facetowardes(canwid2, canhei2, mousex, mousey, "r");
          if (
            tick - lastshot >
            maintank[players[myno].type].tankguns.relodetime[0] - 1
          ) {
            if (
              tick - lastshot >
              maintank[players[myno].type].tankguns.relodetime[0] *
                (1 / maintank[players[myno].type].tankguns.canshootattime[0])
            ) {
              lastshot++;
            }
            if (keys[0] == 1) {
              if (!changedtype) {
                lastshot = tick;
                iwanttoshoot++;
              }
            }
          }

          wasd();
          moveplayer();
        }
      }
    } else {
      // if (new Date().getSeconds() % 10 == 0) {
      sendmessage("startmeup", { name: myname, num: myno });
      //}
      myno = recivemesage("yourno");

      if (typeof myno === "number") {
        gameabletostart = 1;
      } else {
        gameabletostart = 0;
      }
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  } else {
    players = [
      { x: 0, y: 0, lives: 1, name: "", type: 1, fasing: 0, topdir: 0 },
    ];
    myno = 0;

    bagkround();
    ctx.translate(canwid2 / 2, -canhei2 / 2);
    drawplayers();
    ctx.translate(-(canwid2 / 2) - 25 - (scofbutton[0] - 1) * 50, canhei2 / 2);

    ctx.fillStyle = "lightgrey";
    ctx.strokeStyle = "black";
    ctx.translate(canwid2, canhei2);
    ctx.scale(scofbutton[1], scofbutton[1]);
    ctx.fillRect(-75, -25, 150, 50);
    ctx.strokeRect(-75, -25, 150, 50);
    ctx.fillStyle = "black";

    ctx.fillText(myname, 0, 10);
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    ctx.translate(canwid2 + 100 + (scofbutton[1] - 1) * 75, canhei2);
    ctx.fillStyle = "black";

    ctx.scale(scofbutton[0], scofbutton[0]);
    ctx.fillStyle = "#45d4d9";
    ctx.fillRect(-50, -25, 100, 50);
    ctx.font = "30px Comic Sans MS";
    ctx.fillStyle = "red";
    ctx.textAlign = "center";
    ctx.fillText("start", 0, 10);

    if (
      mousex - 100 < canwid2 + scofbutton[0] * 50 &&
      mousex - 100 > canwid2 - 50 &&
      mousey < canhei2 + scofbutton[0] * 25 &&
      mousey > canhei2 - scofbutton[0] * 25
    ) {
      scofbutton[0] -= (scofbutton[0] - 1.2) / 20;

      if (keys[0] == 1) {
        start = 1;
      }
    } else {
      scofbutton[0] += (1 - scofbutton[0]) / 20;
    }
    if (
      mousex + 25 < canwid2 + 75 &&
      mousex + 25 > canwid2 - scofbutton[1] * 75 &&
      mousey < canhei2 + scofbutton[1] * 25 &&
      mousey > canhei2 - scofbutton[1] * 25
    ) {
      scofbutton[1] -= (scofbutton[1] - 1.2) / 20;

      if (keys[0] == 1) {
        scofbutton[2] = 1;
      }
    } else {
      scofbutton[1] += (1 - scofbutton[1]) / 20;
    }
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
}
setInterval(ticks, 0);
setInterval(() => {
  if (window.innerHeight < window.innerWidth) {
    if (
      document.getElementById("canvas").style.width !==
        window.innerWidth + "px" ||
      document.getElementById("canvas").style.height !==
        window.innerHeight + "px"
    ) {
      canvas.height =
        window.innerHeight * (window.innerHeight < 700) +
        700 * (!window.innerHeight < 700);
      canvas.width = (window.innerWidth / window.innerHeight) * canvas.height;
      document.getElementById("canvas").style.width = window.innerWidth + "px";
      document.getElementById("canvas").style.height =
        window.innerHeight + "px";

      canhei2 = canvas.height / 2;
      canwid2 = canvas.width / 2;
      canhei = canvas.height;
      canwid = canvas.width;
    }
  } else {
    if (
      document.getElementById("canvas").style.width !==
        window.innerWidth + "px" ||
      document.getElementById("canvas").style.height !==
        window.innerHeight + "px"
    ) {
      canvas.width =
        window.innerWidth * (window.innerWidth < 500) +
        500 * (!window.innerWidth < 500);
      canvas.height = (window.innerHeight / window.innerWidth) * canvas.width;
      document.getElementById("canvas").style.width = window.innerWidth + "px";
      document.getElementById("canvas").style.height =
        window.innerHeight + "px";

      canhei2 = canvas.height / 2;
      canwid2 = canvas.width / 2;
      canhei = canvas.height;
      canwid = canvas.width;
    }
  }
}, 0);
