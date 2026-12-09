$(document).ready(function(){
	var consoles = [
		{name: "consoles/classic", count: 6},
		{name: "consoles/classic_v2", count: 3},
		{name: "consoles/classic2", count: 7},
		{name: "consoles/classic2_v2", count: 2},
		{name: "consoles/junior1", count: 6},
		{name: "consoles/junior", count: 5},
		{name: "microgenius/DendyJr_v2/JuniorMG2", count: 6},
		{name: "microgenius/DendyJr/JuniorMG", count: 6},
		{name: "consoles/junior2", count: 6},
		{name: "consoles/JuniorIIa", count: 8},
		{name: "consoles/Junior2P", count: 7},
		{name: "consoles/junior_ivp", count: 6},
		{name: "consoles/subor", count: 5},
		{name: "consoles/snes", count: 8},
		{name: "consoles/segapro16bit", count: 7},
		{name: "consoles/Pro16Bit", count: 5},
		{name: "consoles/SegaMD2", count: 5},
		{name: "consoles/segaMD2_v3", count: 5},
		{name: "consoles/SegaMD2_PAL", count: 6},
		{name: "consoles/segaMD2_v4", count: 10},
		{name: "consoles/PanasonicFZ10", count: 5},
		{name: "consoles/Gameboy2", count: 4},
		{name: "consoles/Gameboy1", count: 2},
		{name: "consoles/classic_v3", count: 10},
		{name: "consoles/secam", count: 4},
		{name: "consoles/sega_md2_eur", count: 2},
		{name: "consoles/Gameboy3", count: 1},
		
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