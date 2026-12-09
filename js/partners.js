$(document).ready(function(){
	var partners = [
		{name: "partners/KenBoy", count: 8},
		{name: "partners/KenKid", count: 2},
		{name: "partners/KenKidII", count: 8},
		{name: "partners/Bitman2", count: 7},
		{name: "partners/SuperBitman", count: 12},
		{name: "partners/SuperBitman_v2", count: 9},
		{name: "partners/Bitman3000B", count: 4},
		{name: "partners/Poster", count: 2},
		{name: "partners/family", count: 8},
		{name: "partners/BitmanTurbo", count: 2},
		{name: "partners/tetrad", count: 3},
		{name: "partners/cart", count: 3},
		{name: "partners/ad", count: 5},
		{name: "partners/KenKidII_v2", count: 6},
		{name: "partners/KenKid_v2", count: 3},
		{name: "partners/megaKen", count: 3},
		{name: "partners/megaKen_v2", count: 7},


	];

	for(var i = 0; i < partners.length; i++) {
		GlobalObj.getGallery("#gallery"+i, partners[i]);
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