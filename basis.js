// メニューロールオーバー

$(function(){

	$("img.rollover").mouseover(function(){

		$(this).attr("src",$(this).attr("src").replace(/^(.+)(\.[a-z]+)$/, "$1_on$2"));

	}).mouseout(function(){

		$(this).attr("src",$(this).attr("src").replace(/^(.+)_on(\.[a-z]+)$/, "$1$2"));

	});

});

// hover
$(function(){
    var menuBox = $("a img:not(.rollover) ");
     
    menuBox.hover(function(){ 
        $(this).stop().animate({'opacity' : '0.5'}, 200);  
    },function(){
        $(this).stop().animate({'opacity' : '1'}, 200);
    }
    );
});

(function($){
$(function() {
	//TOPへスクロール
		var btn_top = $('.toTop');
		
		$(">a",btn_top).click(function(){
			$("body,html").animate({
				scrollTop: 0
			}, 500);
			return false;
	});
	//スクロール
		$("a[href^=#]").click(function(){
			var targetY = $($(this).attr('href')).offset().top;
			$('html,body').animate({scrollTop: targetY}, 800, 'swing');
			return false;
	});
});
})(jQuery);

//top
$(function() {
	var topBtn = $('#page-top');	
	topBtn.hide();
	//スクロールが100に達したらボタン表示
	$(window).scroll(function () {
		if ($(this).scrollTop() > 50) {
			topBtn.fadeIn();
		} else {
			topBtn.fadeOut();
		}
	});
	//スクロールしてトップ
    topBtn.click(function () {
		$('body,html').animate({
			scrollTop: 0
		}, 500);
		return false;
    });
});

$(function(){
	if(location.hash != ''){
		$(location.hash).fadeIn();
	}else{
		$('panel').show();
	}

$(".tab li").click(function(){
	var index = $(this).parent("ul").children("li").index(this);
	$(this).siblings("li").removeClass("active");
	$(this).addClass("active");
	$(this).parent("ul").nextAll(".panel").hide();	
	$(this).parent("ul").nextAll(".panel").eq(index).fadeIn();	
	return false;
});
});
	

/* smartphone */
$(function(){
	if(location.hash != ''){
		$(location.hash).fadeIn();
	}else{
		$('panel').show();
	}

$(".tab li").click(function(){
	var index = $(this).parent("ul").children("li").index(this);
	$(this).siblings("li").removeClass("active");
	$(this).addClass("active");
	$(this).parent("ul").nextAll(".panel").hide();	
	$(this).parent("ul").nextAll(".panel").eq(index).fadeIn();	
	return false;
});
});
	


$(function() {
	$('#menu_btn1').click(function(){
		$("#dmenu1").slideToggle(
	    "speed",
	    function(){
	    }
		);
		
	});
});


$(function() {
	$('#menu_btn2').click(function(){
		$("#dmenu2").slideToggle(
	    function(){
	    }
		);
		
	});
});

$(function() {
	$('#menu_btn3').click(function(){
		$("#dmenu3").slideToggle(
	    "speed",
	    function(){
	    }
		);
		
	});
});

$(function() {
	$('#menu_btn1').click(function(){
		$("#dmenu2, #dmenu3").hide(
	    "speed",
	    function(){
	    }
		);
		
	});
});

$(function() {
	$('#menu_btn2').click(function(){
		$("#dmenu3, #dmenu1").hide(
	    "speed",
	    function(){
	    }
		);
		
	});
});

$(function() {
	$('#menu_btn3').click(function(){
		$("#dmenu2, #dmenu1").hide(
	    "speed",
	    function(){
	    }
		);
		
	});
});
$(function() {
	$('#menu,#gmenu a').click(function(){
		$("#gmenu").slideToggle(
	    "speed",
	    function(){
			
	    }
		);
	});
});

// accordion 
$(function(){
     
$(".accordion p").click(function(){
    $(this).next("ul").slideToggle();
    $(this).children("span").toggleClass("open");
}); 
 
$(".accordion dt").click(function(){
    $(this).next("dd").slideToggle();
    $(this).next("dd").siblings("dd").slideUp();
    $(this).toggleClass("open");    
    $(this).siblings("dt").removeClass("open");
});
 
});

// accordion 
;(function($){
	var touch = false;
	$('#humberger').on('click touchstart',function(e){
		switch (e.type) {
			case 'touchstart':
				drawerToggle();
				touch = true;
				return false;
			break;
			case 'click':
				if(!touch)
					 drawerToggle();
				return false;
			break;
		 }
		function drawerToggle(){
			$('body').toggleClass('drawer-opened');
			touch = false;
		}
	})
	$('#overlay').on('click touchstart',function(){
		$('body').removeClass('drawer-opened');
	})
})(jQuery);

$(window).scroll(function(){
	if ($(window).scrollTop() > 20) {
		$('header').addClass('headscroll');
	} else {
		$('header').removeClass('headscroll');
	}
});


$(window).on('load', function () {
  $('#js-loader').fadeOut(3000);
});

$(window).load(function() {
	var urlHash = location.hash;
	var headerHight = 100; //ヘッダの高さ
	if(urlHash != ""){
		var target = $(urlHash);
		var position = target.offset().top - headerHight; //ヘッダの高さ分位置をずらす
		$("html, body").animate({ scrollTop: position }, 550, "swing");
	}
});