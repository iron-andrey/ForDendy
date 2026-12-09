$(document).ready(function(){
	var accessories = [
		{name: "accessories/Hypershot", count: 7},
		{name: "accessories/turbofight", count: 5},
		{name: "accessories/beretta2", count: 3},
		{name: "accessories/Machinegun2", count: 4},
		{name: "accessories/omega2", count: 3},
		{name: "accessories/omega", count: 2},
		{name: "accessories/VideoGun", count: 2},
		{name: "accessories/lasergun", count: 3},
		{name: "accessories/Joy", count: 2},
		{name: "accessories/ActionJoy", count: 4},

	];

	for(var i = 0; i < accessories.length; i++) {
		GlobalObj.getGallery("#gallery"+i, accessories[i]);
	}
	var currItem = 0;

	$(".dotted", "#content-right").css("display", "none");
	$("#b" + currItem, "#content-right").css("display", "block");


	//клик на название
	$(".leftitem", "#content-left")
	.on("click", function() {
		var num = parseInt($(this).attr("id").substr(1));
		$("#b" + currItem, "#content-right").css("display", "none");
		$("#l" + currItem, "#content-left").removeClass("active");
		currItem = num;
		$("#b" + currItem, "#content-right").css("display", "block");
		$("#l" + currItem, "#content-left").addClass("active");

	});	
});