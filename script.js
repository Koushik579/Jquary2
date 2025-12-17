$(document).ready(function () {
  $("#but1").mouseenter(function () {
    //$(this).hide();
    //alert("Button is hidden");
    document.getElementById("but2").style.backgroundColor = "green";
  });
  $("h1").mouseenter(function () {
    document.getElementById("but2").style.backgroundColor = "green";
  });
  $("#but1").mouseout(function () {
    document.getElementById("but2").style.backgroundColor = "white";
  });
  $("#but1").click(function () {
    //document.getElementById("but1").style.marginLeft = "50%";
    $("#menu").slideToggle("slow");
  });
  $("#cen").click(function () {
    $("#menu").animate({ left: "250px", height: "+=165px", width: "+=65px" });
  });
});
