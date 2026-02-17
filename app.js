const endDate = "27 October 2030 11:00 PM";

document.getElementById("end-date").innerText = endDate;

const inputs = document.querySelectorAll("input");

function clock() {
  const end = new Date(endDate);
  const now = new Date();
  console.log(end);
  console.log(now);
  const diff = (end - now) / 1000; // Milisecond ko seconds me convert krne k liye 1000 se divide krengay

  if (diff < 0) return;

  // convering into Days:-

  inputs[0].value = Math.floor(diff / 3600 / 24);

  // convering remaining seconds in hours:-

  inputs[1].value = Math.floor(diff / 3600) % 24;

  // now in minutes:-

  inputs[2].value = Math.floor(diff / 60) % 60;

  // in seconds:-

  inputs[3].value = Math.floor(diff) % 60;
}

clock();

/**
 *  1 day = 24 hrs
 *  1 hrs = 60 mins
 *  60 mins = 3600 sec
 */

setInterval(() => {
  clock();
}, 1000);
