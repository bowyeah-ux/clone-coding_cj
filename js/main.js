$(function(){
    // header navtop, nav가 있는데 스크롤탑이 0이면 header전체 다 나와 근데?? 스크롤탑이 48px보다 커지면 nav만 나와
    let scrollLast = 0;
    // let pageof = $('').offset().top
    
    $(window).scroll(function(){
        let scrollCurrent = $(window).scrollTop()
        if(scrollCurrent > scrollLast){
            $('header').css('top', '-120px')
           $('.headertop').addClass('on')
        }else if($(window).scrollTop() == 0){
            $('.headertop').removeClass('on')
        }else{
            $('header').css('top', '0px')
            $('.headertop').addClass('on')
        }

        
        scrollLast = scrollCurrent
        
    })

    const imgSwiper = new Swiper('.mainslide',{})
    const textSwiper = new Swiper('.textSlide',{})

    imgSwiper.controller.control = textSwiper
    textSwiper.controller.control = imgSwiper




})