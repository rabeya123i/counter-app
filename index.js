window.onload = function () {
  var sec = document.getElementById("seconds");
  var start = document.getElementById("start");
  var stop = document.getElementById("stop");
  var reset = document.getElementById("reset");

  var seconds = 0;
  var milliseconds = 0;
  var interval;

  start.onclick = function () {
    clearInterval(interval); // prevent multiple intervals
    interval = setInterval(startTimer, 10);
  };

  stop.onclick = function () {
    clearInterval(interval);
  };

  reset.onclick = function () {
    clearInterval(interval);
    seconds = 0;
    milliseconds = 0;
    sec.innerHTML = "00";
  };

  function startTimer() {
    milliseconds++;

    if (milliseconds >= 100) {
      seconds++;
      milliseconds = 0;
    }

    sec.innerHTML = (seconds < 10 ? "0" : "") + seconds;
  }
};
