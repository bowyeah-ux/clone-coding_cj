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


    $(document).ready(function() {
    // 1. 슬라이드들을 순서대로 가져와서 다시 정렬
    var slides = $('.mainslide .swiper-slide').get();
    slides.sort(function(a, b) {
        // 클래스명(first, second...)이나 data-index 기준으로 정렬 로직 추가 가능
        return $(a).index() - $(b).index(); 
    });
    $('.mainslide .swiper-wrapper').append(slides);

    // 2. 그 후 Swiper 초기화
    var mainSwiper = new Swiper('.mainslide', {

        
        // 옵션 설정
    });
});




})