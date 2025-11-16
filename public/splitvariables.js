async function splitvars(mainvar) {
  if (typeof mainvar == "object") {
    if (lastservertick == mainvar.time && lastservertick !== 1000) return;
    players = mainvar.Players;
    length;
    lastservertick;
    dart = mainvar.darts;
    tickhappenin = 1;
    lastservertick = mainvar.time;
  }
}
