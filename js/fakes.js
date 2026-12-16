$(document).ready(function(){
	var fakes = [
		{name: "fakes/classic", count: 6},
		{name: "fakes/junior", count: 7},
		{name: "fakes/junior2f", count: 8},
		{name: "fakes/junior3", count: 9},
		{name: "fakes/junior3_v2", count: 7},
		{name: "fakes/zoga", count: 6},
		{name: "fakes/classic2", count: 8},
		{name: "fakes/eagle_v2", count: 3},
		{name: "fakes/classic3", count: 3},
	];

	for(var i = 0; i < fakes.length; i++) {
		GlobalObj.getGallery("#gallery"+i, fakes[i]);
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