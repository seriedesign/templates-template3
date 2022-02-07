import Zoom from '../components/zoom.js';

import FormNotify from '../components/formNotify';
import Store from '../components/store';
import Variants from '../components/variants';
import Shipping from '../components/shipping';

import Swiper, { Navigation } from 'swiper';
Swiper.use([Navigation]);

window.sliderProduct = [];

const Product = {
  $sectionProduct: $('[data-section-product]'),
  $wrapperImages: $('[data-section-product]').find('[data-product-images]'),
  $sliderProduct: $('[data-section-product]').find(
    '[data-product-images] [data-main-slider]'
  ),
  $thumbsProduct: $('[data-section-product]').find(
    '[data-product-images] [data-slider-thumbs]'
  ),
  /*
    Exibe as primeiras imagens do produto
    ** Importante para quando houver imagem por sku **
  */
  showFirstImages: function () {
    var _this = this;
    var variants = vnda.variants.all();
    var $imagesWithoutSkus = _this.$sliderProduct.find('.image-without-sku');
    var $thumbsWithoutSkus = _this.$thumbsProduct.find('.image-without-sku');

    if ($imagesWithoutSkus.length > 0) {
      /*
        Todas as imagens sem skus são exibidas sempre
      */

      $imagesWithoutSkus.removeClass('inactive').addClass('active');

      $thumbsWithoutSkus.removeClass('inactive').addClass('active');
    } else {
      /*
        Percorre todas as variantes
      */
      for (var i = 0; i < variants.length; i++) {
        if (variants[i].main) {
          //console.info(variants[i]);

          // Procura a imagem que contém o sku e a exibe
          _this.$sliderProduct
            .find('[data-image][data-skus-image*="' + variants[i].sku + '"]')
            .addClass('active')
            .removeClass('inactive');

          _this.$thumbsProduct
            .find(
              '[data-image-thumb][data-skus-image*="' + variants[i].sku + '"]'
            )
            .addClass('active')
            .removeClass('inactive');
        }
      }
    }
  },
  setGallery: function () {
    var _this = this;

    var galleryThumbs = new Swiper('.swiper[data-slider-thumbs]', {
      direction: 'vertical',
      slidesPerView: 'auto',
      spaceBetween: 11,
      freemode: true,
      watchSlidesVisibility: true,
      watchSlidesProgress: true,
      simulateTouch: true,
      watchOverflow: true,
    });

    var gallery = new Swiper('.swiper[data-main-slider]', {
      slidesPerView: 1,
      spaceBetween: 0,
      watchOverflow: true,
      simulateTouch: false,
      autoHeight: true,
      navigation: {
        nextEl: '.wrapper-slider .swiper-button-next',
        prevEl: '.wrapper-slider .swiper-button-prev',
      },
    });

    window.sliderProduct.push(gallery);

    $(document).on('click', '[data-image-thumb]:visible', function () {
      gallery.slideTo($(this).index('[data-image-thumb]:visible'));
    });
  },
  submitNotify: function () {
    $(document).on('submit', '[data-form-notify]', function (event) {
      event.preventDefault();
      template_store.submitFormNotify($(this));
    });
  },
  setRelateds: function () {
    var galleryRelated = new Swiper('.produtos-relacionados .swiper', {
      slidesPerView: 2,
      spaceBetween: 20,
      watchOverflow: true,
      navigation: {
        nextEl: $('.produtos-relacionados').find('.swiper-button-next'),
        prevEl: $('.produtos-relacionados').find('.swiper-button-prev'),
      },
      breakpoints: {
        400: {
          slidesPerView: 2,
        },
        640: {
          slidesPerView: 2,
        },
        768: {
          slidesPerView: 3,
        },
        1024: {
          slidesPerView: 4,
        },
      },
    });
  },
  init: function () {
    this.showFirstImages();
    this.setGallery();
    Variants.init();

    window.addEventListener('load', () => {
      this.setRelateds();
      FormNotify.init();
      Shipping.init();
    });

    var mzOptions = { 
      expand: "off", 
      zoomOn: "click",
      zoomPosition: "inner", 
      expandZoomMode: "off",
      textHoverZoomHint: "",
      textClickZoomHint: "Clique para dar zoom"
    };
    var mzMobileOptions = {
      zoomWidth: 30, 
      zoomOn: "click", 
      zoomPosition: "inner", 
      expand: "off", 
      expandZoomMode: "off",
      textClickZoomHint: 'Dois toques para o zoom'
    };

    $('.tabs .titulo').on('click', function () {
      var id = $(this).data('content');

      $('.tabs .titulo').removeClass('active');
      $(this).addClass('active');

      $('.contents .content').removeClass('active');
      $(id).addClass('active');
    });

    $('.infos-compra .minus').on('click', function (e) {
      e.preventDefault();
      if ($('.infos-compra [name="quantity"]').val() > 1) {
        $('.infos-compra [name="quantity"]').val(
          parseInt($('.infos-compra [name="quantity"]').val(), 10) - 1
        );
      }
    });

    $('.infos-compra .plus').on('click', function (e) {
      e.preventDefault();
      $('.infos-compra [name="quantity"]').val(
        parseInt($('.infos-compra [name="quantity"]').val(), 10) + 1
      );
    });

    $(document).on('submit','[data-form-product]', function (event) {
      event.preventDefault();

      var $form = $(this);
      var $parent = $form.closest('[data-box-produto]');

      var $btnComprar = $parent.find('[data-action="add-cart"]');

      var respValidated = Store.validateFormProduct($form);
      var $boxResponse = $parent.find('.msg-response');

      if (respValidated.validated) {
        Store.addItem($form, $parent);
      } else {
        //console.info('não foi');
        Store.setRespValidateProduct(respValidated, $form, $boxResponse);
      }
    }); 
  },
};

export default Product;
