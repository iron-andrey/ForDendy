$(document).ready(function(){
	var artefacts = [
		{name: "artefacts/znachok", count: 3},
		{name: "artefacts/steepler_zn", count: 2},
		{name: "artefacts/videoigry", count: 5},
		{name: "artefacts/calendar", count: 4},
		{name: "artefacts/dkmanual", count: 5},
		{name: "artefacts/Ad1", count: 4},
		{name: "artefacts/box", count: 11},
		{name: "artefacts/paket", count: 2},
		{name: "artefacts/cert", count: 2},
		{name: "artefacts/mosposyltorg", count: 2},
		{name: "artefacts/clock", count: 3},
		{name: "artefacts/talon", count: 3},
		{name: "artefacts/stickers", count: 4},
		{name: "artefacts/check", count: 4},
		{name: "artefacts/dubna", count: 1},
		{name: "artefacts/consolebox", count: 2},
		
		
	];

	for(var i = 0; i < artefacts.length; i++) {
		GlobalObj.getGallery("#gallery"+i, artefacts[i]);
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