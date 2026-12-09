var GlobalObj = GlobalObj || {};

(function () {

    for(var i = 0; i < Pages.list.length; i++){
        $("#menu").append('<a class="menuitem" id="m' + i + '" href="' + Pages.list[i].page + '">' + Pages.list[i].shortname.toUpperCase() + '</a>');
    }
    $("#m" + (Pages.list.length-1)).addClass("last");


    var days = ["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];
    var months = ["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];

    var dt1 = new Date();
    var str = days[dt1.getDay()] + ", " + dt1.getDate() + " " + months[dt1.getMonth()] + " " + dt1.getFullYear() + " года";

    $("#date").html(str);

    /*-----------------------------------------exports-----------------------------------------*/
    this.MainBlock = function (id,header,label,img,link) {
        return('<div class="inlineblock default" id="' + id + '"><div class="innerdef"><a href="' + link + '"><h3 class="picheader">' + header + '</h3><div class="piclabel">' + label + '</div><img src="' + img + '" class="previewpic"></a></div></div>');
    }

    this.scrollToAnchor = function (name){
        $('html, body').animate({scrollTop: $('[name="' + name + '"]').offset().top}, 500);
    }

    this.getGallery = function (divId, {name,count}) {
        $(divId).append('<div class="previewCont"/>');
        for(var i = 1; i <= count; i++) {
            $(".previewCont", divId).append('<img class="preview" id="p' + i + '" src="img/' + name + '_' + i + '.jpg" />');
        }
        $("#p1", divId).addClass("activePreview");        
        $(divId).append('<img num="1" class="full-image" src="img/' + name + '_1.jpg" />');

        $(".preview", divId)
        .on("click", function() {
            var num = parseInt($(this).attr("id").substr(1));
            $(".preview", divId).removeClass("activePreview");
            $(this).addClass("activePreview");
            $(".full-image", divId).attr("src", 'img/' + name + '_' + num + '.jpg').attr("num", num);
        });
        $(".full-image", divId)
        .on("click", function() {
            var num = parseInt($(this).attr("num"));
            num++;
            if (num > count) {
                num = 1;
            }
            $(".preview", divId).removeClass("activePreview");
            $("#p"+num, divId).addClass("activePreview");
            $(".full-image", divId).attr("src", 'img/' + name + '_' + num + '.jpg').attr("num", num);
        });
    }
}).apply(GlobalObj);