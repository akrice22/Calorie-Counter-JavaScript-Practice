const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
];
const weekdays = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
];

const giveaway = document.querySelector('.giveaway');
const deadline = document.querySelector('.deadline');
const items = document.querySelectorAll('.deadline-format h4');

//new Date() gives current date but if want something specific
// start with year, month (starts at 0 so may is 4, not 5), day, hour, minutes, seconds
let futureDate = new Date(2024,7,15,11,30,0);

// extract year
const year = futureDate.getFullYear();
// get hours
const hours = futureDate.getHours();
// get minutes
const minutes = futureDate.getMinutes();

//let month = futureDate.getMonth(); // value from 0-11, we get 4 not the word May
let month = futureDate.getMonth();
month = months[month];
// day
const date = futureDate.getDate();
//weekday
const weekday = weekdays[futureDate.getDay()];

giveaway.textContent = `giveaway ends on ${weekday}, ${date} ${month} ${year} ${hours}:${minutes}am`;

// future time in milliseconds
const futureTime = futureDate.getTime();

//subtract todays time from the future for countdown 
function getRemainingTime() {
  const today = new Date().getTime();
  const t = futureTime - today;
  // 1s = 1000ms
  // 1m = 60s
  // 1hr = 60min
  // 1d = 24hrs
 
  //values in milliseconds for one day
  const oneDay = 24 * 60 * 60 * 1000;
  //ms in one hour
  const oneHour = 60 * 60 * 1000;
  //ms in 1 minute
  const oneMinute = 60 * 1000;
  // calculate all values (days first)
  let days = t / oneDay;
  days = Math.floor(days);
  // calculate hours now
  let hours = Math.floor((t % oneDay) / oneHour);
         //get remainder (%) hours after the days calcualted 
 // calculate minutes 
 let minutes = Math.floor((t % oneHour) / oneMinute);
 // calculate seconds 
 let seconds = Math.floor((t % oneMinute) / 1000);

 // set values array;
 const values = [days,hours,minutes,seconds];

function format(item){
    if(item < 10){
        return item = `0${item}`
    }
    return item
}

 // iteraite over items
 items.forEach(function(item,index){
    item.innerHTML = format(values[index]);
 });
  if(t < 0){
    clearInterval(countdown);
    deadline.innerHTML = `<h4 class="expired">Sorry, this giveaway has ended</h4>`;
  }
}

//countdown, callback function going every second
let countdown = setInterval(getRemainingTime,1000);

getRemainingTime();