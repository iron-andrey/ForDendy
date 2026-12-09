$(document).ready(function(){
	var consoles = [
		{name: "microgenius/DendyJr_v2/JuniorMG2", count: 6},
		{name: "microgenius/DendyJr/JuniorMG", count: 6},
		{name: "microgenius/iq200/iq200", count: 2},
		{name: "microgenius/iq301/iq301", count: 6},
		{name: "microgenius/iq501/iq501", count: 20},
		{name: "microgenius/iq502/iq502", count: 3},
		{name: "microgenius/iq701/iq701", count: 6},
		{name: "microgenius/iq901/iq901", count: 2},
		{name: "microgenius/iq1000/iq1000", count: 20},
		{name: "microgenius/iq2000/iq2000", count: 5},
		{name: "microgenius/iq2000/iq2000_v2", count: 7},
		{name: "microgenius/iq701/iq701k", count: 5},
		{name: "microgenius/iq1000/iq1001", count: 4},
		{name: "microgenius/SuperKingII/SuperKingII", count: 29},
		{name: "microgenius/brick/brick", count: 2},
		{name: "microgenius/uzi/uzi", count: 5},
		{name: "microgenius/gamepad/TIJ-309k", count: 10},
		{name: "microgenius/gamepad/gamepad", count: 7},
	];

	for(var i = 0; i < consoles.length; i++) {
		GlobalObj.getGallery("#gallery"+i, consoles[i]);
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