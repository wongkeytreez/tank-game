function artforplayers(nofortank) {
  if (maintank[nofortank] == null) {
    maintank[nofortank] = { tankbottom: [], tanktop: [], tankguns: [] };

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
      } else if (colorforme == 2) {
        wantedcolor = "#6b6b6b";
      } else if (colorforme == 3) {
        wantedcolor = "#7d7c7c";
      } else if (colorforme == 4) {
        wantedcolor = "#787878";
      } else if (colorforme == 5) {
        wantedcolor = "#8a8a8a";
      } else if (colorforme == 6) {
      } else if (colorforme == 7) {
      }
      ctx.fillStyle = wantedcolor;
      ctx.fillRect(x1 - w1 / 2, y1 - w1 / 2, w1, w1);
    }
    if (nofortank == 101) {
      maintank[nofortank].tankbottom = {
        x: [-35, 0, 35, -35, 0, 35, -45, 0, 45],
        y: [-40, -35, -40, 0, 0, 0, 40, 45, 40],
        size: [40, 30, 40, 40, 40, 40, 40, 50, 40],
        color: [2, 3, 2, 2, 3, 2, 2, 2, 2],
      };
      (maintank[nofortank].tanktop = {
        x: [0],
        y: [0],
        size: [40],
        color: [4],
      }),
        (maintank[nofortank].tankguns = {
          x: [0, 0],
          y: [-30, -50],
          size: [20, 20],
          color: [3, 3],
          connectinggun: [1, 1],
          backaway: [180, 180],
          wheregunsshoot: [1],
          maxgoback: [10],
          relodetime: [20],
          canshootattime: [0.7],
        });
    }
    if (nofortank == 200) {
      maintank[nofortank].tankbottom = {
        x: [],
        y: [],
        color: [],
      };
      (maintank[nofortank].tanktop = {
        x: [-60, 60, -0, 0, 0],
        y: [0, 0, 60, -60, 0],
        size: [150, 150, 150, 150, 200],
        color: [2, 2, 2, 2, 3],
      }),
        (maintank[nofortank].tankguns = {
          x: [0],
          y: [-40],
          size: [0],
          color: [0],
          connectinggun: [1],
          backaway: [180],
          wheregunsshoot: [1],
          maxgoback: [1],
          relodetime: [50],
          canshootattime: [0.7],
        });
    }
    if (nofortank == 0) {
      maintank[nofortank].tankbottom = {
        x: [-30, 0, 30, -30, 0, 30, -25, 0, 25],
        y: [15, 30, 15, -5, -35, -5, -25, 0, -25],
        size: [20, 40, 20, 20, 30, 20, 20, 40, 20],
        color: [2, 4, 2, 2, 2, 2, 4, 3, 4],
      };
      (maintank[nofortank].tanktop = {
        x: [],
        y: [],
        size: [],
        color: [],
      }),
        (maintank[nofortank].tankguns = {
          x: [0],
          y: [-40],
          size: [0],
          color: [0],
          connectinggun: [1],
          backaway: [180],
          wheregunsshoot: [1],
          maxgoback: [1],
          relodetime: [50],
          canshootattime: [0.7],
        });
    }
    if (nofortank == 1) {
      maintank[nofortank].tankbottom = {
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
        color: [1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 2, 2, 2, 2],
      };
      maintank[nofortank].tanktop = {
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
        color: [
          2,
          3,
          2,
          3,
          2,
          2,
          2,
          3,
          2,
          3,
          2,
          2,
          2,
          3,
          3,
          2,
          3,
          3,
          2,
          2,
          2,
          3,
          2,
          3,
          2,
          ,
          2,
          2,
          2,
          2,
          2,
        ],
      };
      maintank[nofortank].tankguns = {
        x: [20, -20, 20, -20],
        y: [-65, -65, -90, -90],
        size: [30, 30, 20, 20],
        color: [2, 2, 3, 3],
        connectinggun: [1, 2, 1, 2, 1, 2],
        backaway: [180, 180],
        wheregunsshoot: [3, 4],
        maxgoback: [20, 20],
        relodetime: [50, 50],
        canshootattime: [0.5],
      };
    }

    if (nofortank == 2) {
      maintank[nofortank].settings = { speed: 1.5 };

      maintank[nofortank].tankbottom = {
        x: [-30, 30, -30, 30, -30, 30, -30, 30, 0],
        y: [-40, -40, -10, -10, 10, 10, 40, 40, 0],
        size: [30, 30, 30, 30, 30, 30, 30, 30, 50],
        color: [3, 3, 2, 2, 2, 2, 2, 2, 4],
      };
      maintank[nofortank].tanktop = {
        x: [],
        y: [],
        size: [],
        color: [],
      };
      maintank[nofortank].tankguns = {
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
      maintank[nofortank].tankbottom = {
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
      maintank[nofortank].tanktop = {
        x: [25, -25, 0],
        y: [0, 0, 0],
        size: [30, 30, 60],
        color: [3, 3, 2],
      };
      maintank[nofortank].tankguns = {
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
  } else {
  }
}
function tanksupgrade(n) {
  if (n == 1) {
    return [2, 3];
  }
  if (n == 2) {
    return [];
  }
  if (n == 3) {
    return [];
  }
}
