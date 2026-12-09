$(document).ready(function(){
	var journals = [
		{name: "journals/j1", count: 1},
		{name: "journals/j2", count: 1},
		{name: "journals/j3", count: 1},
		{name: "journals/j4", count: 1},
                {name: "journals/j5", count: 1},	
		{name: "journals/j6", count: 1},
		{name: "journals/j7", count: 1},
		{name: "journals/j8", count: 1},		
		{name: "journals/j9", count: 1},
		{name: "journals/j10", count: 1},
		{name: "journals/j11", count: 1},
		{name: "journals/j12", count: 1},
      	        {name: "journals/j13", count: 1},	
		{name: "journals/j14", count: 1},
		{name: "journals/j15", count: 1},
		{name: "journals/j16", count: 1},		
		{name: "journals/j17", count: 1},		
		{name: "journals/j18_1", count: 1},		
		{name: "journals/j18_2", count: 1},	
		{name: "journals/j19_1", count: 1},		
		{name: "journals/j20", count: 1},	
		{name: "journals/j21", count: 1},		
		{name: "journals/j22", count: 1},				
		{name: "journals/j23", count: 1},
		{name: "journals/j24", count: 1},
	];

	for(var i = 0; i < journals.length; i++) {
		GlobalObj.getGallery("#gallery"+i, journals[i]);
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