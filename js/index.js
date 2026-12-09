$(document).ready(function(){

	for(var i=0;i<Pages.list.length;i++){
		$("#mainmenu").append(GlobalObj.MainBlock("d"+i,Pages.list[i].name,Pages.list[i].desc,"img/mainpage/pic"+i+".jpg",Pages.list[i].page));
	}


});