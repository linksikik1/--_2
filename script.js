$(document).ready(function() {
    $('#menu-btn').click(function (){
    $(this).toggleClass('fa-times');
    $('.navbar').toggleClass('active');
    
    });

    $(window).on('scroll',function(){
       if ($(window).scrollTop() > 0){
          $('.header').addClass('active');
       } else {
        $('.header').removeClass ('active');
       }
     });
 let typed = new Typed('.typing-text', {
        strings: ['Музыкантом', 'Видеоблогером', 'Стримером'],
        typeSpeed: 120,
        loop: true 
    });
    $('.button').click(function() {
      let filter = $(this).attr('data-filter');

      if (filter == 'all') {
         $('.gallery-container .img').show(400);
      } else {
         $('.gallery-container .img').not('.' + filter).hide(200);
         $('.gallery-container .img').filter('.' + filter).show(400);
      }
    });
    $('.gallery-container').magnificPopup({
      delegate: 'a',
      type: 'image',
      gallery: {
         enabled: true
      },
    });
    let swiper = new Swiper('.review-slider', {

      spaceBetween: 20,
      loop: true,
      autoplay: {
         delay: 3000,
         disableOnInteractio: false,
    },
    breakpoints: {
      0: {
         slidesPerView: 1,
      },

      768: {
         slidesPerView: 2,
      },

      1024: {
         slidesPerView: 3,
      },

    },

   });

});
