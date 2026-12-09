$(document).ready(function(){

	var total_articles = Press.list.length;
	var half_art = Math.round(total_articles/2);

	//добавление списка заголовков статей
	for(var i = 0; i<total_articles; i++) {
		var lc = $("#leftcol1");
		if(i > half_art - 1){
			lc = $("#leftcol2");
		}
		var rnd = Math.floor(Math.random()*5.99);
		lc.append('<div class="presspreview" id="p' + i + '"><img src="img/publicity/under' + rnd + '.png" class="under"><div class="articledate">' + Press.list[i].date + '</div><div class="issue">' + Press.list[i].name + ', ' + Press.list[i].num + '</div><div class="articletitle">' + Press.list[i].title + '</div><div class="square"></div></div>');
	}

	//клик на превью статьи
	$(".presspreview")
	.on("click", function() {
		var num = parseInt($(this).attr("id").substr(1));
		currArticle = num;
		$(".presspreview").find(".under").css("visibility","hidden");
		GlobalObj.scrollToAnchor("art");
		setArticle(currArticle);
	});

	var currArticle = 0;
	setArticle(currArticle);

	//клик на кнопку следующей статьи
	$("#bNextArticle")
	.on("click",function(){
		currArticle++;
		if(currArticle == total_articles) {currArticle = 0}
		$(".presspreview").find(".under").css("visibility","hidden");
		setArticle(currArticle);
	});

	//отображение выбранной статьи
	function setArticle(article){
		$("#rightcol").find(".articledate2").html(Press.list[article].date);
		$("#rightcol").find(".issue2").html(Press.list[article].name + ', ' + Press.list[article].num);
		$("#rightcol").find(".articletitle2").html(Press.list[article].title);
		$("#rightcol").find(".article").html(Press.list[article].text);
		$("#rightcol").find(".articleauthor").html("Автор: " + Press.list[article].author);
		$("#p" + article).find(".under").css("visibility","visible");
	}
});