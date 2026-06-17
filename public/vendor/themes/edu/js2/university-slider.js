$(document).ready(function() {
    $('.universities__slider').slick({
        infinite: true,
        slidesToShow: 5,
        slidesToScroll: 1,
        arrows: false,
        speed: 500,
        // adaptiveHeight: true,
        dots: true,
        appendDots: $('.js-slider-line-universities'),
        autoplay: true,
        autoplaySpeed: 10000,

        responsive: [{
            breakpoint: 992,
            settings: {
                slidesToShow: 1,
                centerPadding: '70px',
                variableWidth: false,
                centerMode: false,
            }
        }]
    });
});

var filtered = false;

$('.js-fav-universes').on('click', function() {
    filterSlider()
    $('.universities__slider').slick('slickFilter', '.js-fav-universe');
    $('.js-fav-universes').addClass('btn--university-active');
});

$('.js-ukr-universes').on('click', function() {
    filterSlider()
    $('.universities__slider').slick('slickFilter', '.js-ukr-universe');
    $('.js-ukr-universes').addClass('btn--university-active');
});

$('.js-uzb-universes').on('click', function() {
    filterSlider()
    $('.universities__slider').slick('slickFilter', '.js-uzb-universe');
    $('.js-uzb-universes').addClass('btn--university-active');
});

$('.js-geo-universes').on('click', function() {
    filterSlider()
    $('.universities__slider').slick('slickFilter', '.js-geo-universe');
    $('.js-geo-universes').addClass('btn--university-active');
});

$('.js-rus-universes').on('click', function() {
    filterSlider()
    $('.universities__slider').slick('slickFilter', '.js-rus-universe');
    $('.js-rus-universes').addClass('btn--university-active');
});

$('.js-all-universes').on('click', function() {
    filterSlider();
    $('.universities__slider').slick('slickFilter', '.js-all-universe');
    $('.js-all-universes').addClass('btn--university-active');
});

function filterSlider() {
    $('.universities__slider').slick('slickUnfilter');
    $('.btn-universities-nav').removeClass('btn--university-active');
}


$('.js-university-slider__next-btn').on('click', function() {
    $('.universities__slider').slick('slickNext');

});

$('.js-university-slider__prev-btn').on('click', function() {
    $('.universities__slider').slick('slickPrev');
});


$('.universities__slider').on('init', function(slick) {
    let active = $('.universities__slider .slick-active');
    let first = active.eq(0);
    let last = active.eq(active.length - 1);
    first.addClass('opacity');
    last.addClass('opacity');
});

$('.universities__slider').on('afterChange', function(event, slick, currentSlide, nextSlide) {
    let active = $('.universities__slider .slick-active');
    let first = active.eq(0);
    let last = active.eq(active.length - 1);
    active.removeClass('opacity')
    first.addClass('opacity');
    last.addClass('opacity');
});