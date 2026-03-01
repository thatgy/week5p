var CheckInButton = document.getElementById("checkInBtn");
var checkedIn=false;

const goal=50; //set this to whatever, this is back end stuff 
console.log(document.getElementById("waterCount").value);
var tmnums=[parseInt(document.getElementById("waterCount").textContent),parseInt(document.getElementById("zeroCount").textContent),parseInt(document.getElementById("powerCount").textContent)]; //total people is the sum of this list, no need to waste space on an extra var
console.log(tmnums);

var frm= document.getElementById("checkInForm");
var atdinfo=[document.getElementById("attendeeName").value, document.getElementById("teamSelect").value];
//console.log(atdinfo);
//ok, this is simple, first take stuff from each form, increment the people counter, then depending on their selection of team, increment that counter, this is trivial
//localStorage.getItem("isc")
CheckInButton.addEventListener("click", function(){
  event.preventDefault();
   atdinfo=[document.getElementById("attendeeName").value, document.getElementById("teamSelect").value];
   tmnums=[parseInt(document.getElementById("waterCount").textContent),parseInt(document.getElementById("zeroCount").textContent),parseInt(document.getElementById("powerCount").textContent)]; //total people is the sum of this list, no need to waste space on an extra var
console.log(tmnums);

  //later I realized the try-catch was redundent, but oh well.
  
    //a long line of code that increments the counter for whichever team they selected, and also updates the html to reflect the new count, this is done by using the team name to find the correct element and then incrementing the corresponding index in the tmnums list, which is used to keep track of the counts for each team anyway 
  document.getElementById(atdinfo[1]+"Count").innerHTML= ++(tmnums[atdinfo[1]==="water"?0:atdinfo[1]==="zero" ? 1:atdinfo[1]==="power" ?2:-1]); 
  document.getElementById("attendeeCount").innerHTML=tmnums.reduce((a,b)=>a+b,0); //sum up all teams, set the value of the total count in one line
 var prc=Math.round((parseInt(document.getElementById("attendeeCount").textContent)/goal)*100);
 //store team percentages and counts in local storage 
 localStorage.setItem("attendeeCount", document.getElementById("attendeeCount").textContent); //there goes any storage space saved by not having an extra var for total count, just get it from the html element anyway, this is purly for the sake of the assignment 
 localStorage.setItem("tmnums", JSON.stringify(tmnums));
 localStorage.setItem("prc", prc);
 checkedIn=true;
 localStorage.setItem("isc", checkedIn);
 
if(prc===100) {alert("Goal reached! Congratulations! Kudos to User "+atdinfo[0]+" has checked in and helped reach the goal as the last attendee!"); 
 }else{
  //maybe implementing a full scale redirect or HTML change with a new blue banner and aformentioned congrats message would be nicer
  //rebuild page; change to "congratulation" stage 
  


  alert("User "+atdinfo[0]+" has checked in! "+prc+"% of the goal reached!");
 }//if the goal is reached, alert the user, this is just a fun little feature I added in, not required by the assignment...I was going to do a full page rewrite + greeting, but that was not meant to be

  document.getElementById("progressBar").style.width=prc+"%"; //set the progress bar width
  

  
  


    //alert("Please select a team");


});