$(".comments-section .comment-reply-link").click(function(e) {
    e.preventDefault();
    $(".comments-section .form-wraps").toggleClass('feedback_container_form_db');
    $('body').css('overflow', 'hidden');
});

$(".comments-section .form-wraps.feedback_container_form .feedback_container_form_closed").click(function(e) {
    e.preventDefault();
    $(".comments-section .form-wraps").toggleClass('feedback_container_form_db');
    $("body").css('overflow', '');
});

$(".comments-section .form-wraps.feedback_container_form .comments_form_bg_dn").click(function(e) {
    e.preventDefault();
    $(".comments-section .form-wraps").toggleClass('feedback_container_form_db');
    $("body").css('overflow', '');
});

$("#menu").click(function(e) {
    e.preventDefault();
    $("#menu").toggleClass('menu_img_vh');
});

function foundAndAddClass(name) {
    $('.single_page .about-content .about-text').find(`${name}`).map(function() {
        if (this.style.textAlign === 'center' || this.style.textAlign === 'right') {
            this.style = ''
            this.classList.add('ta_left')
        }
    });
};

function textFontSizeNone(name) {
    $('.single_page .about-content .about-text').find(`${name}`).map(function() {
        if (this.style.color === 'rgb(255, 255, 255)' || this.style.color === 'white') {
            this.classList.add('fs_none')
        }
    });
};

function textIndentNone(name) {
    $('.single_page .about-content .about-text').find(`${name}`).map(function() {
        $(this).height() < 30 && this.classList.add('not_text_indent')
    });
};

function textReplaceDots(name) {
    $('.single_page .about-content .about-text').find(`${name}`).map(function() {
        this.innerText = this.textContent.replace('● ', '')
    });
};

function ulMarginNone(name) {
    $('.single_page .about-content .about-text').find(`${name}`).map(function() {
        if (this.style !== '') this.style = ''
    });
};

textIndentNone('p');

textFontSizeNone('p');
textFontSizeNone('span');

foundAndAddClass('p');
foundAndAddClass('h2');
foundAndAddClass('h3');
foundAndAddClass('h4');

textReplaceDots('li');
ulMarginNone('ul');

function standartWidth(width) {
    $('html').css('font-size', `${16 * $(window).width() / width}px`);
}

if ($(window).width() >= 992) {
    standartWidth(1440);
    $(window).resize(function() {
        if ($(window).width() >= 992) {
            standartWidth(1440);
        } else {
            standartWidth(360);
        }
    });
} else {
    standartWidth(360);
    $(window).resize(function() {
        if ($(window).width() >= 992) {
            standartWidth(1440);
        } else {
            standartWidth(360);
        }
    });
}