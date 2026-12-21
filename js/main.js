$('.tab-li').on('click', function(){
    $('.tab-li').removeClass('active');
    $(this).addClass('active');
})

$('.tab-list').on('click', function(){
    $('.tab-list').removeClass('active');
    $(this).addClass('active');
})

$('.cal-tab ul li').on('click', function(){
    $('.cal-tab ul li').removeClass('active');
    $(this).addClass('active');
})

$('.days-squear').on('click', function(){
    $('.days-squear').removeClass('active');
    $(this).addClass('active');
})
function setMobileMenu(open) {
    $('body').toggleClass('mobile-menu-open', open);
    $('.mobile-menu-btn')
        .attr('aria-expanded', open)
        .attr('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
}

$('.mobile-menu-btn').on('click', function(){
    setMobileMenu(!$('body').hasClass('mobile-menu-open'));
})

$('.mobile-menu-dim').on('click', function(){
    setMobileMenu(false);
})

$(document).on('keydown', function(event){
    if (event.key === 'Escape') {
        setMobileMenu(false);
    }
})

$(window).on('resize', function(){
    if (window.innerWidth > 768) {
        setMobileMenu(false);
    }
})
