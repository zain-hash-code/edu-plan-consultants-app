$(document).ready(function() {
    $('.gallery__slider').slick({
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: false,
        speed: 500,
        autoplay: true,
        autoplaySpeed: 10000,
        dots: true,
        appendDots: $('.js-slider-line-gallery'),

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

    $('.js-gallery-slider__next-btn').on('click', function() {
        $('.gallery__slider').slick('slickNext');
    });


    $('.js-gallery-slider__prev-btn').on('click', function() {
        $('.gallery__slider').slick('slickPrev');
    });



    $('.gallery-slider-mobile--next').on('click', function() {
        $('.gallery__slider').slick('slickNext');
    });


    $('.gallery-slider-mobile--prev').on('click', function() {
        $('.gallery__slider').slick('slickPrev');

    });

    let screenSize = $(window).width();
    $(window).resize(function() {
        screenSize = $(window).width();
        //console.log(screenSize)
    })


    $('.gallery__slider').on('init', function(slick) {
        var active = $('.gallery__slider .slick-active');


        var first = active.eq(0);
        var last = active.eq(active.length - 1);
        first.addClass('opacity');
        last.addClass('opacity');

        if (screenSize < 721) {
            const sliders = $('.gallery-slider-item');
            const curSlider = $('.slick-active');
            sliders.addClass('opacity');
            curSlider.removeClass('opacity');
        }

    });

    $('.gallery__slider').on('afterChange', function(event, slick, currentSlide, nextSlide) {
        var active = $('.gallery__slider .slick-active');
        var first = active.eq(0);
        var last = active.eq(active.length - 1);
        active.removeClass('opacity')
        first.addClass('opacity');
        last.addClass('opacity');

        if (screenSize < 721) {
            const sliders = $('.gallery-slider-item');
            const curSlider = $('.slick-active');
            sliders.addClass('opacity');
            curSlider.removeClass('opacity');
        }
    });
});





//suctom buttons