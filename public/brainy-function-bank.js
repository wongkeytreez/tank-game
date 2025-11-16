function shortenxy(x1, y1, x2, y2) {
  var shxy;
  if (x1 < y1) {
    shxy = {
      x: x1 / y1 / 2,
      y: 1 - x1 / y1 / 2,
    };
  } else if (x1 == y1) {
    shxy = { x: 0.5, y: 0.5 };
  } else {
    shxy = {
      y: y1 / x1 / 2,
      x: 1 - y1 / x1 / 2,
    };
  }

  return shxy;
}
function facetowardes(xf, yf, xtw, ytw, rordg) {
  let theta;
  const xdir = ytw - yf;
  const ydir = xf - xtw;
  if (rordg == "d") {
    theta = Math.atan2(ydir, xdir) * (180.0 / Math.PI);
  }
  if (rordg == "r") {
    theta = Math.atan2(ydir, xdir);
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
function dirtoxy(dir, rod) {
  if (rod !== "r") {
    dir = dir * (Math.PI / 180);
  }

  return {
    x: Math.floor(Math.sin(dir) * 1000) / 1000,
    y: -Math.floor(Math.cos(dir) * 1000) / 1000,
  };
}
function changefaceing(facingnow, wantoface) {
  wantoface -= facingnow;
  facingnow = 0;
  if (Math.abs(wantoface) > 3.14159) {
    if (wantoface > 0) {
      wantoface -= 6.28319;
    } else if (wantoface < 0) {
      wantoface += 6.28319;
    }
  } else {
  }

  if (Math.abs(wantoface) > 0.5) {
  }
  if (Math.abs(wantoface) > 3) {
    if (facing < Math.PI) {
      return Math.PI / (acel / 200);
    } else {
      return -(Math.PI / (acel / 200));
    }
  } else {
    return Math.sign(wantoface);
  }
}
