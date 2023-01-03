import Swiper, { Navigation, Pagination } from 'swiper';
Swiper.use([Navigation, Pagination]);

const Home = {
  setFullbanner: function () {
    const fullbannerSections = document.querySelectorAll('[data-fullbanner]');
    fullbannerSections.forEach((section) => {
      const carousel = section.querySelector('.swiper');
      const pagination = section.querySelector('.swiper-pagination');
      const next = section.querySelector('.swiper-button-next');
      const prev = section.querySelector('.swiper-button-prev');

      const newFullbanner = new Swiper(carousel, {
        slidesPerView: 1,
        spaceBetween: 0,
        watchOverflow: true,
        navigation: {
          nextEl: next,
          prevEl: prev,
        },
        pagination: {
          el: pagination,
          type: 'bullets',
          clickable: true,
        },
      });
    });
  },
  setSliderHome: function () {
    var sliderSectionHome = new Swiper('#swiper-section', {
      loop: false,
      slidesPerView: 1.7,
      spaceBetween: 15,
      watchOverflow: true,
      pagination: {
        el: '.swiper-pagination-section',
        type: 'bullets',
        clickable: true,
        renderBullet: function (index, className) {
          return '<span class="' + className + '"></span>';
        },
      },
      breakpoints: {
        640: {
          slidesPerView: 1.7,
          spaceBetween: 15,
        },
        768: {
          slidesPerView: 1.7,
          spaceBetween: 30,
        },
        1024: {
          slidesPerView: 3.3,
          spaceBetween: 40,
        },
      },
    });
  },
  init: function () {
    var _this = this;
    _this.setFullbanner();
    window.addEventListener('load', _this.setSliderHome);

    $('.category-tabs .links a').on('click', function (e) {
      e.preventDefault();
      $('.category-tabs .links a').removeClass('active');
      $(this).addClass('active');
      var tag = $(this).attr('href');
      $('.category-tabs .item').removeClass('active');
      $('[data-link="' + tag + '"]').addClass('active');
    });
  },
};

window.addEventListener('DOMContentLoaded', () => {
  Home.init();
})
