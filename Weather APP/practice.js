// const currentTime = new Date ((1786754903) * 1000);
// const time = currentTime.getHours();

// console.log(time);
// console.log(regionNamesInEnglish.of("IN"));
// const curTime = () => {
// const date = new Date(Date.UTC( 19800));
// options = {
//   hour: "numeric",
//   minute: "numeric",
//   second: "numeric",
// };
// console.log(new Intl.DateTimeFormat("en-US", options).format(date));
// // }
//  curTime();
// const regionNamesInEnglish = new Intl.DisplayNames(["en"], { type: "region" });

// const date = new Date ((1786781833) * 1000);
// options = {
//   weekday: "long",
//   year: "numeric",
//   month: "long",
//   day: "numeric",
// };
// const dateTimeFormat3 = new Intl.DateTimeFormat("en-US", options);
// console.log(dateTimeFormat3.format(date));
 

// const getCountryTime = (timeZoneIdentifier) => {
//   option = {
//     timeZone: timeZoneIdentifier,
//     timeStyle: "medium",
//     dateStyle: "long",
//   };
//   return new Intl.DateTimeFormat('en-US', option).format(new Date());
  
// }
// console.log(getCountryTime());
const getCountryTime = (offsetInSecond) => {
    const utcDate = new Date();
    const targetTimeMs = utcDate.getTime() + (utcDate.getTimezoneOffset() * 60000) + (offsetInSecond * 1000);
    const targetDate = new Date(targetTimeMs);
    // console.log(targetDate);
    // console.log(utcDate.getTime());
    
    // console.log(utcDate.getTimezoneOffset() * 60000);
    // console.log(offsetInSecond * 1000);
    
    
  option = {
    timeStyle: "medium",
    dateStyle: "long",
  };
  
         Intl.supportedValuesOf('timeZone');
   return  new Intl.DateTimeFormat("en-US", option).format(targetDate);;
  
//   return new Intl.DateTimeFormat('en-US', option).format(new Date());
}
console.log(getCountryTime(3600));
  setInterval( () => {
     console.log(getCountryTime());
        },1000)
// const ms = 1786836907235;
// console.log(Math.floor(ms / 3600000));
// console.log(Math.floor((ms % 3600000) / 60000));
// console.log(Math.floor((ms % 60000) / 1000));
