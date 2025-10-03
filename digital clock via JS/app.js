setInterval(function (){

  var currentTime = new Date();
  var hour = currentTime.getHours();
  var minutes = currentTime.getMinutes();
  var seconds = currentTime.getSeconds();

  var hourFormat = "AM";
  if (hour > 11) {
    hourFormat = "PM";
  }

  if (hour === 0) {
    hour = 12; // midnight = 12 AM
  } else if (hour > 12) {
    hour = hour - 12; // convert 13-23 to 1-11 PM
  }

  // Add leading zero
  hour = hour < 10 ? "0" + hour : hour;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  // Show on screen
  document.getElementById("time").textContent = hour + ":" + minutes + ":" + seconds;
  document.getElementById("ampm").textContent = hourFormat;

}, 1000);