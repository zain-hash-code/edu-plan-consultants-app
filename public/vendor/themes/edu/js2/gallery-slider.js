$(document).ready(function() {
    $('.gallery__slider').slick({
        infinite: true,
        slidesToShow: 5,
        slidesToScroll: 1,
        arrows: false,
        speed: 300,
        autoplay: true,
        autoplaySpeed: 10000,
        dots: true,
        appendDots: $('.js-slider-line-gallery'),
        responsive: [{
                breakpoint: 1560,
                settings: {
                    slidesToShow: 5
                }
            },
            {
                breakpoint: 1400,
                settings: {
                    slidesToShow: 5,
                }
            },

            {
                breakpoint: 1100,
                settings: {
                    slidesToShow: 3
                }
            },

            {
                breakpoint: 720,
                settings: {
                    centerMode: true,
                    centerPadding: '60px',
                    slidesToShow: 3,
                    variableWidth: true,
                    adaptiveHeight: true
                }
            }
        ]
    });
});

var d = document.getElementById('popup');
// d.onclick = b(d); function b (e) {  alert('dssd');};
d.setAttribute('style', 'padding: 4px;box-shadow: rgb(0 0 0 / 40%) 2px 8px 14px;border: 2px solid black;display: block;position: fixed;top: 0%;left: 0%;z-index: 126;background: #020202a3; width: 100%; height: 100%; display: none; flex-direction: column;');
function popup (e) {
    d.style.display = 'block';
    let i = document .createElement('img');
    i.style.height = 'auto';
    // i.setAttribute('onclick', 'closed()');
    i.style.display = 'block';
    i.style.marginRight  = 'auto';
    i.style.marginTop  = '5%';
    i.style.marginLeft = 'auto';
    i.style.width  = '50%';
    i.style.height = '50%';
    // i.style.width = '50%';
   
    i.src = e.src;
    let t = document.createElement('div');
    t.innerHTML = e.getAttribute('title');
    t.style.textAlign  = 'center';
    t.style.fontSize   = '20px';
    t.style.color  = 'white';
    d.innerHTML = i.outerHTML + t.outerHTML;
    d.focus();
}
function popupclose (e) {
    d.style.display = 'none';

}



//suctom buttons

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
        const curSlider = $('.slick-center');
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
        const curSlider = $('.slick-center');
        sliders.addClass('opacity');
        curSlider.removeClass('opacity');
    }
});