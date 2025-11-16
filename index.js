const { json } = require("express");
const express = require("express");
const app = express();
const datastore = require("nedb");
const socket = require("socket.io");
const PORT = 3000;

var shape = { x: [], y: [], type: [], dir: [], moverate: [] };
let tankmain = [];
let nextpl = [0];
let rorb = 1;

var tick = -50;
var darts = [];
var players = [];
app.use(express.static("public"));
const server = app.listen(PORT, () =>
  console.log(`Server listening on port: ${PORT}`)
);

const io = socket(server);

io.sockets.on("connection", newConnection);
function player(isbot, id) {
  this.num;
  this.name = id;
  for (numberforme = 0; numberforme < players.length + 1; numberforme++) {
    if (numberforme == players.length) {
      this.num = numberforme;
      break;
    }
    if (players[numberforme].name == null) this.num = numberforme;
  }
  this.x = 0;
  this.y = 0;

  this.gname = 0;
  this.nb = 0;
  this.team = rorb;
  this.topdir = 0;
  this.lives = 10;
  this.fasing = 0;
  this.type = 1;
  this.isbot = isbot;
  this.move = function (moved) {};
  this.sendmessage = function (type, data) {
    for (numberforme = 0; numberforme < players.length; numberforme++) {
      if (players[numberforme].name == this.name) {
        io.to(players[numberforme].name).emit(1, { type: type, data1: data });
      }
    }
  };
  this.delete = function () {
    if (players.length > this.num + 1) {
      this.x = 0;
      this.y = 0;
      this.name = null;
      this.gname = 0;
      this.nb = 0;
      this.team = 2;
      this.topdir = 0;
      this.lives = 0;
      this.fasing = 0;
      this.type = 1;
      this.isbot = 2;
    } else {
      players.slice(this.num, 1);
      if (nextpl.length == players.length - 1) players = [];
    }
    nextpl.push(this.num);

    if (players.length == 0) {
      players = [];
      nextpl = [];
    }
  };
}
function dart(type, x, y, dir, speed) {
  this.num = darts.length;
  this.type = type;
  this.x = x;
  this.y = y;
  this.team;
  this.dir = dir;

  this.speed = speed;
  this.timelived = 0;
  this.delete = function () {
    for (changenum = this.num + 1; changenum < darts.length; changenum++) {
      darts[changenum].num -= 1;
    }
    darts.splice(this.num, 1);
  };
  this.move = function () {
    this.timelived++;
    this.x -= dirtoxy(this.dir, "r").x * this.speed;
    this.y -= dirtoxy(this.dir, "r").y * this.speed;
    if (this.timelived > 100) {
      this.delete();
      return;
    }
    for (pltuch = 0; pltuch < players.length; pltuch++) {
      for (
        tnkbx = 0;
        tnkbx < tankmain[players[pltuch].type].tankbottom.x.length;
        tnkbx++
      ) {
        const shx = tankmain[players[pltuch].type].tankbottom.x[tnkbx];
        const shy = tankmain[players[pltuch].type].tankbottom.y[tnkbx];
        const tuchx =
          dirtoxy(players[pltuch].fasing, "r").x * shy +
          dirtoxy(players[pltuch].fasing, "r").y * shx +
          players[pltuch].x;
        const tuchy =
          -(
            dirtoxy(players[pltuch].fasing, "r").x * shx -
            dirtoxy(players[pltuch].fasing, "r").y * shy
          ) + players[pltuch].y;
        if (
          is_tuching(darts[this.num].x, darts[this.num].y, 20, tuchx, tuchy, 20)
        ) {
          this.delete();
          players[pltuch].delete();
          return;
        }
      }
    }
  };
}

function is_tuching(s1x, s1y, s1w, s2x, s2y, s2w) {
  if (Math.abs(s1x + s2x) + Math.abs(s1y + s2y) < (s1w + s2w) / 2) {
    return true;
  }
  return false;
}

function dirtoxy(dir, rod) {
  if (rod !== "r") {
    dir = dir * (180 / Math.PI);
  }

  return {
    x: Math.floor(Math.sin(dir) * 1000) / 1000,
    y: -Math.floor(Math.cos(dir) * 1000) / 1000,
  };
}
function artforplayers(nofortank) {
  if (tankmain[nofortank] == null) {
    tankmain[nofortank] = {
      settings: {},
      tankguns: [],
      tankbottom: [],
      tanktop: [],
    };

    if (nofortank == 101) {
      tankmain[nofortank].settings = { speed: 2 };
      tankmain[nofortank].tankbottom = {
        x: [-35, 0, 35, -35, 0, 35, -45, 0, 45],
        y: [-40, -35, -40, 0, 0, 0, 40, 45, 40],
        size: [40, 30, 40, 40, 40, 40, 40, 50, 40],
      };
      (tankmain[nofortank].tanktop = {
        x: [0],
        y: [0],
        size: [40],
      }),
        (tankmain[nofortank].tankguns = {
          x: [0, 0],
          y: [-30, -50],
          wheregunsshoot: [1, 1],

          relodetime: [50],
        });
    }
    if (nofortank == 0) {
      tankmain[nofortank].tankbottom = {
        x: [-30, 0, 30, -30, 0, 30, -25, 0, 25],
        y: [15, 30, 15, -5, -35, -5, -25, 0, -25],
        size: [20, 40, 20, 20, 30, 20, 20, 40, 20],
      };
      (tankmain[nofortank].tanktop = {
        x: [],
        y: [],
        size: [],
      }),
        (tankmain[nofortank].tankguns = {
          x: [0],
          y: [-40],

          wheregunsshoot: [1],

          relodetime: [50],
        });
    }
    if (nofortank == 1) {
      tankmain[nofortank].settings = { speed: 1 };
      tankmain[nofortank].tankbottom = {
        x: [
          -40, -20, 20, 40, -40, 40, -40, 40, -40, 40, -40, 40, -40, 40, -40,
          -20, 20, 40,
        ],
        y: [
          -50, -50, -50, -50, -30, -30, -10, -10, -0, -0, 10, 10, 30, 30, 50,
          50, 50, 50,
        ],
        size: [
          20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20,
          20,
        ],
      };
      tankmain[nofortank].tanktop = {
        x: [
          -40, -20, 0, 20, 40, -60, -40, -20, 0, 20, 40, 60, -60, -40, -20, 0,
          20, 40, 60, -60, -40, -20, 0, 20, 40, 60, -40, -20, 0, 20, 40,
        ],
        y: [
          -40, -40, -40, -40, -40, -20, -20, -20, -20, -20, -20, -20, -0, -0,
          -0, -0, -0, -0, -0, 20, 20, 20, 20, 20, 20, 20, 40, 40, 40, 40, 40,
        ],
        size: [
          20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20,
          20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20,
          20, 20, 20, 20, 20, 20, 20, 20,
        ],
      };
      tankmain[nofortank].tankguns = {
        x: [20, -20, 20, -20],
        y: [-65, -65, -90, -90],

        wheregunsshoot: [3, 4],

        relodetime: [100, 100],
      };
    }

    if (nofortank == 2) {
      tankmain[nofortank].settings = { speed: 1.5 };

      tankmain[nofortank].tankbottom = {
        x: [-30, 30, -30, 30, -30, 30, -30, 30, 0],
        y: [-40, -40, -10, -10, 10, 10, 40, 40, 0],
        size: [30, 30, 30, 30, 30, 30, 30, 30, 50],
        color: [3, 3, 2, 2, 2, 2, 2, 2, 4],
      };
      tankmain[nofortank].tanktop = {
        x: [],
        y: [],
        size: [],
        color: [],
      };
      tankmain[nofortank].tankguns = {
        x: [-20, -20, 10, 0, 0, 0, 0],
        y: [10, -10, 0, 10, -14, -38, -62],
        size: [20, 20, 20, 25, 25, 25, 25],
        color: [3, 3, 3, 2, 2, 2, 2, 2],
        connectinggun: [1, 1, 1, 1, 1, 1, 1],
        backaway: [180],
        wheregunsshoot: [7],
        maxgoback: [20],
        relodetime: [70],
        canshootattime: [0.9],
      };
    }
    if (nofortank == 3) {
      tankmain[nofortank].settings = { speed: 0.9 };

      tankmain[nofortank].tankbottom = {
        x: [
          -10, 10, -45, 45, -45, 45, -45, 45, -45, 45,

          0,
        ],
        y: [
          -25, -25, -30, -30, -10, -10, 10, 10, 30, 30,

          0,
        ],
        size: [
          30, 30, 30, 30, 30, 30, 30, 30, 30, 30,

          60,
        ],
        color: [
          3, 3, 2, 2, 2, 2, 2, 2, 2, 2,

          4,
        ],
      };
      tankmain[nofortank].tanktop = {
        x: [25, -25, 0],
        y: [0, 0, 0],
        size: [30, 30, 60],
        color: [3, 3, 2],
      };
      tankmain[nofortank].tankguns = {
        x: [0, 0],
        y: [-40, -20],
        size: [30, 30],
        color: [4, 4],
        connectinggun: [1, 1, 1, 1, 1, 1, 1, 1, 1],
        backaway: [180],
        wheregunsshoot: [2],
        maxgoback: [10],
        relodetime: [20],
        canshootattime: [0.2],
      };
    }
  }
}

function summondart(data) {
  for (
    l = 0;
    l < tankmain[players[data.num].type].tankguns.wheregunsshoot.length;
    l++
  ) {
    const shx =
      tankmain[players[data.num].type].tankguns.x[
        tankmain[players[data.num].type].tankguns.wheregunsshoot[l] - 1
      ];
    const shy =
      tankmain[players[data.num].type].tankguns.y[
        tankmain[players[data.num].type].tankguns.wheregunsshoot[l] - 1
      ];
    darts.push(
      new dart(
        1,
        dirtoxy(data.topdir, "r").x * shy +
          dirtoxy(data.topdir, "r").y * shx -
          players[data.num].x,
        -(
          dirtoxy(data.topdir, "r").x * shx -
          dirtoxy(data.topdir, "r").y * shy
        ) - players[data.num].y,
        data.topdir,
        10
      )
    );
  }
}

function newConnection(socket) {
  if (tick < 0) {
    // socket.disconnect();

    return;
  }

  if (nextpl.length < 1) {
    nextpl.push(players.length);
  }
  players[nextpl[nextpl.length - 1]] = new player(0, socket.id);
  nextpl.pop();
  socket.on("disconnect", () => {
    for (i = 0; i < players.length; i++) {
      if (players[i].name !== socket.id) continue;
      players[i].delete();

      break;
    }
  });

  socket.on("startmeup", (data) => {
    for (i = 0; i < players.length; i++) {
      if (players[i].name !== socket.id) continue;
      players[i].sendmessage("yourno", i);

      break;
    }
  });

  socket.on("changexy", async (data) => {
    if (!players[data.num]) {
      return;
    }
    if (
      !tankmain ||
      !players[data.num].type ||
      tankmain[players[data.num].type] == null
    ) {
      artforplayers(players[data.num].type);
    }

    if (
      Math.abs(
        players[data.num].x +
          data.x * tankmain[players[data.num].type].settings.speed
      ) < 10000 ||
      Math.abs(
        players[data.num].x +
          data.x * tankmain[players[data.num].type].settings.speedt
      ) == 10000
    ) {
      players[data.num].x +=
        data.x * tankmain[players[data.num].type].settings.speed;
    } else {
      players[data.num].x == 10000 * Math.sign(players[data.num].x);
    }
    if (
      Math.abs(
        players[data.num].y +
          data.y * tankmain[players[data.num].type].settings.speed
      ) < 10000 ||
      Math.abs(
        players[data.num].y +
          data.y * tankmain[players[data.num].type].settings.speed
      ) == 10000
    ) {
      players[data.num].y +=
        data.y * tankmain[players[data.num].type].settings.speed;
    } else {
      players[data.num].y == 10000 * Math.sign(players[data.num].y);
    }
    players[data.num].topdir = Math.floor(data.topdir * 100) / 100;
    players[data.num].fasing = Math.floor(data.fasing * 100) / 100;
    players[data.num].team = players[data.num].team;
    players[data.num].type = players[data.num].type;
    if (data.changety !== 0) {
      players[data.num].type = data.changety;
    }
    players[data.num].x = Math.floor(players[data.num].x * 100) / 100;
    players[data.num].y = Math.floor(players[data.num].y * 100) / 100;

    if (data.shoot.wanttoshoot == 1) {
      summondart(data);
    }
  });
}
function facetowardes(xf, yf, xtw, ytw, rordg) {
  var ydir = xf - xtw;
  var xdir = ytw - yf;
  if (rordg == "d") {
    var theta = Math.atan2(ydir, xdir) * (180.0 / Math.PI);
  }
  if (rordg == "r") {
    var theta = Math.atan2(ydir, xdir);
  }
  if (theta < 0) {
    if (rordg == "d") {
      theta = Math.atan2(ydir, xdir) * (180.0 / Math.PI) + 360;
    }
    if (rordg == "r") {
      theta = Math.atan2(ydir, xdir) + 3.141592653589793 * 2;
    }
  }
  return theta;
}
function bots() {}
function shapes() {}
function makeshape() {
  shape.x.push(-64); //Math.random() * 20000 - 10000);
  shape.y.push(-70); //Math.random() * 20000 - 10000);
  shape.moverate.push(Math.random() * 6);
  shape.type.push(1);
  shape.dir.push(Math.PI); //Math.random() * 6);
}
for (i = 0; i < 1; i++) {
  makeshape();
}
artforplayers(0);
setInterval(async () => {
  if (tick > 1000) {
    tick = 0;
  }
  const lastdartlength = darts.length;
  if (darts[0]) {
    for (i = 0; i < 1; i++) {
      darts[i].move();
    }
  }
  bots();
  shapes();

  rorb = 0;
  for (p = 0; p < players.length; p++) {
    if (players[p].isbot) continue;
    rorb += players[p].team - 2;
    await players[p].sendmessage("returnvars", {
      Players: players,
      darts: darts,
      time: tick,
    });
  }
  if (rorb < 0) {
    rorb = 1;
  } else {
    rorb = 3;
  }
  tick++;
}, 10);
