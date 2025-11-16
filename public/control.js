function controlz() {
  addEventListener("keydown", (Event) => {
    keys[Event.keyCode] = Event.keyCode;
  });
  addEventListener("keyup", (Event) => {
    keys[Event.keyCode] = [];
  });

  document.addEventListener("mousedown", () => {
    keys[0] = 1;
  });
  document.addEventListener("mouseup", () => {
    keys[0] = 0;
  });
}

function wasd() {
  let changeacel = 0;
  xacel = 0;
  yacel = 0;
  if (keys[68] == 68) {
    changeacel = 1;

    xacel += 1;
  }
  if (keys[65] == 65) {
    changeacel = 1;

    xacel -= 1;
  }
  if (keys[83] == 83) {
    changeacel = 1;

    yacel += 1;
  }
  if (keys[87] == 87) {
    changeacel = 1;
    yacel -= 1;
  }
  acel += changeacel * 1;
}

function moveplayer() {
  acel -= (1 - acel / 30) * -(acel * 0.1) * Math.sign(-acel);
  acel -= (acel / 30) * acel * Math.sign(acel);
  acel = Math.floor(acel * 100) / 100;

  sendmessage("changexy", {
    x: Math.floor(dirtoxy(facing, "r").x * acel * 100) / 100,
    y: Math.floor(dirtoxy(facing, "r").y * acel * 100) / 100,
    num: myno,
    fasing: facing,
    topdir: topdir,
    shoot: {
      wanttoshoot: iwanttoshoot,

      dir: topdir,
    },
    changety: changedtype,
  });

  iwanttoshoot = 0;
  changedtype = 0;
}
