$(document).ready(function(){
	var letters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","№"];

	//отрисовка массива букв
	for(var i = 0; i < letters.length; i++) {
		$("#lettercont").append('<div class="letter" id="l' + i + '">' + letters[i] + '</div>');
		var hasCarts = false;
		if (i < letters.length - 1){
			for(var k=0; k<Carts.list.length; k++) {
				if (Carts.list[k].name.substr(0,1) == letters[i]) {
					hasCarts = true;
					break;
				}
			}
			if (!hasCarts) $("#l" + i).css("pointer-events","none").css("opacity","0.5")
		}		
	}
	
	$(".letter", "#lettercont")
	.on("mouseover",function(){
		var num = parseInt($(this).attr("id").substr(1));
		$(this).addClass("letterhover");
	})
	.on("mouseout",function(){
		var num = parseInt($(this).attr("id").substr(1));
		if (num!=currLetter) {
			$(this).removeClass("letterhover");
		}
	})
	.on("click",function(){
		var num = parseInt($(this).attr("id").substr(1));
		currLetter = num;
		$(".letter").removeClass("letterhover");
		$(this).addClass("letterhover");
		setCartList(letters[currLetter]);
		$("#s0").val("");
	});
	console.log(Carts.list.length)

	//отрисовка картриджей
	for(var i = 0; i < Carts.list.length; i++) {
		$("#cartcont").append('<div class="cart inlineblock default" id="c' + i + '" front="true" collapsed="true"><div class="innerdef"><div class="carttitle">' + Carts.list[i].name + '</div><img class="cartimg" src="img/carts/' + Carts.list[i].filename + '.jpg"><div class="cartsnum"></div></div></div>');
		if (Carts.list[i].versions != undefined){
			$("#c" + i).find(".cartsnum").text("+" + (Carts.list[i].versions - 1)).css("display","block");
			for(var j = 2; j <= Carts.list[i].versions; j++){
				ver = "_v" + j;
				$("#c" + i).after('<div class="cart inlineblock default cartvars" ver="' + j + '" id="c' + i + '_' + j + '" front="true"><div class="innerdef"><div class="carttitle">'+Carts.list[i].name+'</div><img class="cartimg" src="img/carts/'+Carts.list[i].filename + ver + '.jpg"><div class="cartsnum"></div></div></div>');
				$("#c" + i + "_" + j).css("display","none");
				$("#c" + i + "_" + j).find(".carttitle").css("color","#999999")
			}
		}		
	}

	//клик по картриджу - смена стороны
	$(".cart").find(".cartimg")
	.on("click", function(){
		switchPic($(this))
	});

	function switchPic(obj, mode){
		var cart = obj.parent().parent();
		var num = parseInt(cart.attr("id").substr(1));
		var front = cart.attr("front");
		var ver = cart.attr("ver");

		if (ver==undefined || ver == "1"){
			ver="";
		} else {
			ver="_v"+ver;
		}

		if (mode == "front"){
			cart.attr("front","true");
			obj.attr("src","img/carts/"+Carts.list[num].filename + ver + ".jpg");
		} else if (mode == "back"){
			cart.attr("front","false");
			obj.attr("src","img/carts/"+Carts.list[num].filename + ver + ".jpg");
		} else {
			if (front == "true"){
				cart.attr("front","false");
				obj.attr("src","img/carts/"+Carts.list[num].filename + ver + "_back.jpg");
			} else {
				cart.attr("front","true");
				obj.attr("src","img/carts/"+Carts.list[num].filename + ver + ".jpg");
			}
		}		
	}

	//клик по цифре в уголке - развёртывание вариантов
	$(".cartsnum")
	.on("click", function() {
		var cart = $(this).parent().parent();
		var num = parseInt(cart.attr("id").substr(1));
		var amt = parseInt(Carts.list[num].versions);
		var coll = cart.attr("collapsed");

		if (coll == "true") {
			for(var i = 2; i <= amt; i ++){
				switchPic($("#c" + num + "_" + i).find(".cartimg"), "front")
				$("#c" + num + "_" + i).css("display","inline-block");
			}
			cart.attr("collapsed","false");
			$(this).addClass("inverse")
		} else {
			for(var i = 2; i <= amt; i++){
				$("#c" + num + "_" + i).css("display","none");
			}
			cart.attr("collapsed","true");
			$(this).removeClass("inverse")
		}
	});

	//обработчик поля поиска
	$("#s0").keyup(function(){
		var searchStr = $("#s0").val();
		if (searchStr.length>1){
			$(".letter").removeClass("letterhover");
			setCartList(searchStr);
			currLetter = -1;
		}

	});

	//начальная установка
	currLetter = 0;
	$("#l" + currLetter).addClass("letterhover");
	setCartList(letters[currLetter]);


	//перестроение списка картриджей
	function setCartList(searchStr){
		$(".cartvars").css("display","none");
		$(".cart").attr("collapsed","true").attr("front","false");
		$(".cartsnum").removeClass("inverse")
		
		searchStr = searchStr.toLowerCase();
		for(var i = 0; i < Carts.list.length; i++){
			switchPic($("#c" + i).find(".cartimg"), "front");

			var amt = Carts.list[i].versions;
			for(var k = 2; k <= amt; k++){
				$("#c" + i + "_"+k).attr("front","false");
				switchPic($("#c" + i + "_" + k).find(".cartimg"), "front");
			}
			var toShow = false;
			if (searchStr.length == 1) {
				if (searchStr == "0") {
					var first = Carts.list[i].name.substr(0,1);
					if (first >= "0" && first <= "9" && Carts.list[i].type != "multicart"){
						toShow = true;
					}
				}
				if (searchStr == "№"){
					if (Carts.list[i].type == "multicart") {
						toShow = true;
					}
				}
				if (searchStr >= "a" && searchStr <= "z") {
					var first = Carts.list[i].name.substr(0,1).toLowerCase();
					if (first == searchStr) {
						toShow = true;
					}
				}
			} else {
				if (Carts.list[i].name.toLowerCase().indexOf(searchStr) != -1) {
					toShow = true;
				}
			}
			if (toShow) {
				$("#c" + i).css("display","inline-block");
				
			} else {
				$("#c" + i).css("display","none")
			}
		}		
	}
});