function rect(x1, y1, w1, colorforme) {
  let wantedcolor;
  if (colorforme == -2) {
    wantedcolor = "#615c32";
  } else if (colorforme == -1) {
    wantedcolor = "#636046";
  } else if (colorforme == 0) {
    wantedcolor = "#3d3d3d";
  } else if (colorforme == 1) {
    wantedcolor = "#666666";
  } else if (colorforme == 0.1) {
    wantedcolor = "#fc8686";
  } else if (colorforme == 0.3) {
    wantedcolor = "#797efc";
  } else if (colorforme == 0.2) {
    wantedcolor = "yellow";
  } else if (colorforme == 2) {
    wantedcolor = "#6b6b67";
  } else if (colorforme == 3) {
    wantedcolor = "#7d7d7d";
  } else if (colorforme == 4) {
    wantedcolor = "#8a8a8a";
  } else if (colorforme == 5) {
    wantedcolor = "#8a8a8a";
  } else if (colorforme == 6) {
  } else if (colorforme == 7) {
  }

  ctx.fillStyle = wantedcolor;
  ctx.fillRect(x1 - w1 / 2, y1 - w1 / 2, w1, w1);
}
function bagkround() {
  ctx.fillStyle = "#696969";
  ctx.fillRect(0, 0, canwid, canhei);

  const wiofbx = canwid / 5;
  ctx.translate(canwid / 2, canhei / 2);
  for (
    xsq = -Math.floor(canwid / wiofbx / 2) - 2;
    xsq < canwid / wiofbx / 2;
    xsq++
  ) {
    for (
      ysq = -Math.floor(canhei / wiofbx / 2) - 2;
      ysq < canhei / wiofbx / 2;
      ysq++
    ) {
      const plx = Math.floor(players[myno].x / wiofbx) * wiofbx;
      const ply = Math.floor(players[myno].y / wiofbx) * wiofbx;
      ctx.fillStyle = "#d9d9d9";
      ctx.globalAlpha = 1;
      ctx.fillRect(
        xsq * wiofbx -
          (Math.floor(players[myno].x / wiofbx) * wiofbx - players[myno].x),
        ysq * wiofbx -
          (Math.floor(players[myno].y / wiofbx) * wiofbx - players[myno].y),
        wiofbx - 1,
        wiofbx - 1
      );
    }
  }

  ctx.translate(-canwid / 2, -canhei / 2);
  ctx.globalAlpha = 0.3;
  ctx.fillStyle = "yellow";
  ctx.fillRect(
    players[myno].x + canwid2 - 360,
    players[myno].y + canhei2 - 360,
    720,
    720
  );
  ctx.fillStyle = "#5c8df7";
  ctx.fillRect(
    players[myno].x + canwid2 - 360 - 9680,
    players[myno].y + canhei2 - 360 - 9680,
    720,
    720
  );
  ctx.fillStyle = "red";
  ctx.fillRect(
    players[myno].x + canwid2 - 360 + 9680,
    players[myno].y + canhei2 - 360 + 9680,
    720,
    720
  );
  ctx.globalAlpha = 1;
  ctx.globalAlpha = 0.8;

  ctx.fillStyle = "#d9d9d9";
  ctx.translate(canwid - 130, canhei - 130);
  ctx.fillRect(0, 0, 100, 100);
  ctx.rect(0, 0, 100, 100);
  ctx.stroke();
  ctx.fillStyle = "#5c8df7";
  ctx.fillRect(0, 0, 10, 10);
  ctx.fillStyle = "red";
  ctx.fillRect(90, 90, 10, 10);
  ctx.fillStyle = "yellow";
  ctx.fillRect(45, 45, 10, 10);
  ctx.fillStyle = "grey";
  ctx.fillRect(
    (20000 - (players[myno].x + 10000)) / 200 - 2.5,
    (20000 - (players[myno].y + 10000)) / 200 - 2.5,
    5,
    5
  );
  ctx.translate(-canwid + 130, -canhei + 130);
  ctx.globalAlpha = 1;
}
function drawplayers() {
  for (i = 0; i < players.length; i++) {
    artforplayers(players[i].type);

    ctx.translate(
      players[myno].x - players[i].x + canwid2,
      players[myno].y - players[i].y + canhei2
    );
    ctx.fillText(players[i].gname, 0, 100);
    ctx.rotate(players[i].fasing + 3.1415926535897993);

    for (
      drwtnk = 0;
      drwtnk < maintank[players[i].type].tankbottom.x.length;
      drwtnk++
    ) {
      if (players[i].team == 3) {
        ctx.fillStyle = "#3be1ed";
      }
      if (players[i].team == 1) {
        ctx.fillStyle = "#cc747a";
      }
      if (players[i].team == 2) {
        ctx.fillStyle = "#cfcf91";
      }

      ctx.globalAlpha = 0.1;
      ctx.fillRect(
        maintank[players[i].type].tankbottom.x[drwtnk] -
          (maintank[players[i].type].tankbottom.size[drwtnk] + 20) / 2,
        maintank[players[i].type].tankbottom.y[drwtnk] -
          (maintank[players[i].type].tankbottom.size[drwtnk] + 20) / 2,
        maintank[players[i].type].tankbottom.size[drwtnk] + 20,
        maintank[players[i].type].tankbottom.size[drwtnk] + 20
      );
    }
    for (
      drwtnk = 0;
      drwtnk < maintank[players[i].type].tankbottom.x.length;
      drwtnk++
    ) {
      ctx.globalAlpha = 1;
      rect(
        maintank[players[i].type].tankbottom.x[drwtnk],
        maintank[players[i].type].tankbottom.y[drwtnk],
        maintank[players[i].type].tankbottom.size[drwtnk],
        maintank[players[i].type].tankbottom.color[drwtnk]
      );
      if (maintank[players[i].type].tankbottom.color[drwtnk] == 3) {
        ctx.globalAlpha = 0.5;
        rect(
          maintank[players[i].type].tankbottom.x[drwtnk],
          maintank[players[i].type].tankbottom.y[drwtnk],
          maintank[players[i].type].tankbottom.size[drwtnk],
          players[i].team / 10
        );
        ctx.globalAlpha = 1;
      }
    }
    ctx.rotate(-(players[i].fasing + 3.1415926535897993));

    ctx.rotate(players[i].topdir + 3.1415926535897993);
    for (
      drwtnk = 0;
      drwtnk < maintank[players[i].type].tanktop.x.length;
      drwtnk++
    ) {
      rect(
        maintank[players[i].type].tanktop.x[drwtnk],
        maintank[players[i].type].tanktop.y[drwtnk],
        maintank[players[i].type].tanktop.size[drwtnk],
        maintank[players[i].type].tanktop.color[drwtnk]
      );
      if (maintank[players[i].type].tanktop.color[drwtnk] == 3) {
        ctx.globalAlpha = 0.5;
        rect(
          maintank[players[i].type].tanktop.x[drwtnk],
          maintank[players[i].type].tanktop.y[drwtnk],
          maintank[players[i].type].tanktop.size[drwtnk],
          players[i].team / 10
        );
        ctx.globalAlpha = 1;
      }
    }
    for (
      drwtnk = 0;
      drwtnk < maintank[players[i].type].tankguns.x.length;
      drwtnk++
    ) {
      const mxrl =
        maintank[players[i].type].tankguns.relodetime[
          maintank[players[i].type].tankguns.connectinggun[drwtnk] - 1
        ] / maintank[players[i].type].tankguns.canshootattime[0];
      const mxgb =
        maintank[players[i].type].tankguns.maxgoback[
          maintank[players[i].type].tankguns.connectinggun[drwtnk] - 1
        ];
      rect(
        maintank[players[i].type].tankguns.x[drwtnk],
        maintank[players[i].type].tankguns.y[drwtnk] +
          ((1 - (tick - lastshot) / mxrl) * mxgb + mxgb / 8),
        maintank[players[i].type].tankguns.size[drwtnk],
        maintank[players[i].type].tankguns.color[drwtnk]
      );
    }
    ctx.rotate(-(players[i].topdir + 3.1415926535897993));
    ctx.translate(
      -(players[myno].x - players[i].x + canwid2),
      -(players[myno].y - players[i].y + canhei2)
    );
  }
  ctx.transform(1, 0, 0, 1, 0, 0);
  artforplayers(players[myno].type);
}
function dodarts() {
  for (i = 0; i < dart.length; i++) {
    ctx.translate(
      canwid2 + dart[i].x + players[myno].x,
      canhei2 + dart[i].y + players[myno].y
    );
    ctx.rotate(dart[i].dir);

    ctx.fillStyle = "#b86e1a";

    rect(0, 0, 20);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }
}
function drawshapes() {
  ctx.transform(1, 0, 0, 1, 0, 0);

  for (i = 0; i < shapes.x.length; i++) {
    ctx.translate(
      canwid2 - shapes.x[i] + players[myno].x,
      canhei2 - shapes.y[i] + players[myno].y
    );
    ctx.rotate(shapes.dir[i]);

    ctx.fillStyle = "#b86e1a";

    rect(0, 15, 30);
    rect(0, -15, 30);
    ctx.rotate(-shapes.dir[i]);
    ctx.translate(
      -(canwid2 - shapes.x[i] + players[myno].x),
      -(canhei2 - shapes.y[i] + players[myno].y)
    );
  }
}
function drawupgrades(upgrd) {
  if (!upgrd) return;
  for (i = 0; i < upgrd.length; i++) {
    artforplayers(upgrd[i]);
    ctx.fillStyle = "#09baa8";
    ctx.strokeStyle = "#096158";

    ctx.translate(
      140 +
        (-140 +
          (140 * (sinceupgrd * (sinceupgrd < Math.floor((i + 2) / 2))) +
            -140 * (sinceupgrd < Math.floor((i + 2) / 2)) +
            140 * Math.floor(i / 2) * (sinceupgrd > Math.floor((i + 2) / 2))) +
          (i % 2 == 1) * 70 -
          Math.floor(i / 2) * 140),
      Math.floor(i / 2) * 70
    );
    ctx.roundRect(0, 0, 65, 65, 10).fill();
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    const mainb = maintank[upgrd[i]].tankbottom;
    for (drwtnk = 0; drwtnk < mainb.x.length; drwtnk++) {
      ctx.globalAlpha = 1;
      ctx.translate(
        140 +
          (-140 +
            (140 * (sinceupgrd * (sinceupgrd < Math.floor((i + 2) / 2))) +
              -140 * (sinceupgrd < Math.floor((i + 2) / 2)) +
              140 *
                Math.floor(i / 2) *
                (sinceupgrd > Math.floor((i + 2) / 2))) +
            (i % 2 == 1) * 70 -
            Math.floor(i / 2) * 140),
        Math.floor(i / 2) * 70
      );
      ctx.translate(32.5, 32.5);
      ctx.rotate(spin);
      ctx.scale(0.4, 0.4);
      rect(
        mainb.x[drwtnk],
        mainb.y[drwtnk],
        mainb.size[drwtnk],
        mainb.color[drwtnk]
      );
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    const maing = maintank[upgrd[i]].tankguns;
    for (drwtnk = 0; drwtnk < maing.x.length; drwtnk++) {
      ctx.globalAlpha = 1;
      ctx.translate(
        140 +
          (-140 +
            (140 * (sinceupgrd * (sinceupgrd < Math.floor((i + 2) / 2))) +
              -140 * (sinceupgrd < Math.floor((i + 2) / 2)) +
              140 *
                Math.floor(i / 2) *
                (sinceupgrd > Math.floor((i + 2) / 2))) +
            (i % 2 == 1) * 70 -
            Math.floor(i / 2) * 140),
        Math.floor(i / 2) * 70
      );
      ctx.translate(32.5, 32.5);
      ctx.rotate(spin);
      ctx.scale(0.4, 0.4);
      rect(
        maing.x[drwtnk],
        maing.y[drwtnk],
        maing.size[drwtnk],
        maing.color[drwtnk]
      );
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }
    const maint = maintank[upgrd[i]].tanktop;
    for (drwtnk = 0; drwtnk < maint.x.length; drwtnk++) {
      ctx.globalAlpha = 1;
      ctx.translate(
        140 +
          (-140 +
            (140 * (sinceupgrd * (sinceupgrd < Math.floor((i + 2) / 2))) +
              -140 * (sinceupgrd < Math.floor((i + 2) / 2)) +
              140 *
                Math.floor(i / 2) *
                (sinceupgrd > Math.floor((i + 2) / 2))) +
            (i % 2 == 1) * 70 -
            Math.floor(i / 2) * 140),
        Math.floor(i / 2) * 70
      );
      ctx.translate(32.5, 32.5);
      ctx.rotate(spin);
      ctx.scale(0.4, 0.4);
      rect(
        maint.x[drwtnk],
        maint.y[drwtnk],
        maint.size[drwtnk],
        maint.color[drwtnk]
      );
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    if (
      mousex + (window.innerWidth - canwid) / 2 >
        (i % 2 == 1) * 70 + (i % 2 == 1) * 5 &&
      mousex + (window.innerWidth - canwid) / 2 <
        (i % 2 == 1) * 70 + 70 + (i % 2 == 1) * 15 &&
      mousey + (window.innerHeight - canhei) / 2 >
        Math.floor(i / 2) * 70 + Math.floor(i / 2) * 5 &&
      mousey + (window.innerHeight - canhei) / 2 <
        Math.floor(i / 2) * 70 + 70 + Math.floor(i / 2) * 10 &&
      keys[0] == 1
    ) {
      changedtype = upgrd[i];
    }
  }
  ctx.transform(1, 0, 0, 1, 0, 0);
}
