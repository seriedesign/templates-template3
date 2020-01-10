import { Z_BLOCK } from "zlib";

var $window = $(window);
var $body = $('body');
var page = $body.data('page');
var $header = $('#header');
var $wrapper = $('#wrapper');
var spaceToHeaderFixed;
var language = $('html').attr('lang');
var timeTransitionDefault = 350;
var texts = [];

texts['pt-BR'] = {
  quantity: 'quantidade',
  price: 'preço',
  cart_empty: 'O seu carrinho está vazio',
  go_product: 'Ir para a página do produto',
  btn_edit_cart: 'Editar pedido',
  btn_checkout: 'Finalizar pedido',
  btn_success: 'Adicionado!',
  errorsTxt: {
    withoutSku: 'Selecione um atributo para o produto'
  }
};

function getText (key, subKey) {
  if (typeof subKey == 'undefined') {
    return texts[language][key];
  } else {
    return texts[language][key][subKey];
  }
}

var store = {
  config: {
    // Seletor do botão de comprar
    selectorBtnBuy: '[data-action="add-cart"]',
    selectorBtnBuyAssinatura: '[data-action="add-cart-assinatura"]',
    // Seletor do elemento que engloba um produto
    selectorWrapperProduct: '[data-box-produto]',
    selectorWrapperProductAssinatura: '[data-box-produto-assinatura]',
    selectorFormProduct: '[data-form-product]',
    selectorFormProductAssinatura: '[data-form-product-assinatura]',
    // Se a store tem versão internacional ou não
    hasInternacionalVersion: false,
    errorsTxt: {
      withoutSku: getText('errorsTxt', 'withoutSku'),
    },
    // configuração de comportamento ao add um produto
    addToCartOpenCartpopup: false,
    addToCartOpenCartpopupMobile: false,
    cartCount: {
      selector: '[data-cart-count]',
      attr: '[data-cart-count-attr]',
      text: '[data-cart-item-text]'
    }
  },
  formatMoney: function (value) {
    // FORMATA UM VALOR
    return "R$ " + value.toFixed(2).replace('.', ',').replace(/(\d)(?=(\d{3})+\,)/g, "$1.");
  },
  validateQuantity: function (_val) {
    // VALIDA SE A QUANTIDADE INFORMADA É UM NÚMERO
    if (!isNaN(_val)) {
      if (parseInt(_val) > 0) {
        return true;
      }
    }

    return false;
  },
  getClearNumber: function (_val) {
    // RETORNA UM NÚMERO LIMPO COMO INT
    if (!isNaN(_val)) {
      clearNumber = parseInt(_val);

      return clearNumber;
    }

    return false;
  },
  validateFormProduct: function (_$form) {
    // VALIDA O FORM DE PRODUTO PARA VER SE O PRODUTO PODE SER ADICIONADO
    var $parent = _$form.closest('[data-box-produto]');
    var $btnComprar = _$form.find('[data-action="add-cart"]');
    var validated = true;
    var errorsTxt = [];

    if ($btnComprar.data('available') == 'false') {
      validated = false;
      errorsTxt.push('');
    } else {
      //  verifica se o sku foi selecionado
      if (_$form.find('[name="sku"]').val() == '') {
        validated = false;
        errorsTxt.push('Selecione um atributo para o produto');
      }

      //  verifica se a quantidade é válida
      //console.log(_$form.find('input[name="quantity"]').val());
      if (_$form.find('input[name="quantity"]').val() <= 0) {
        //console.log("qtd invalida");
        validated = false;
        errorsTxt.push('Quantidade indisponível');
      }
    }

    return {validated: validated, errors: errorsTxt};
  },
  setRespValidateProduct: function (_resp, _$form, _$boxResponse) {
    // var $boxResult = _$form.find('.resp-validate');
    var $boxResult = _$boxResponse;
    var htmlErrors = '';

    if (_resp.validated) {
      $boxResult.empty();

    } else {
      for (var i = _resp.errors.length - 1; i >= 0; i--) {
        htmlErrors += '<span class="msg error">' + _resp.errors[i] + '</span>';
      }

      $boxResult.html(htmlErrors);
    }
  },
  addItemResultDefault: function (_$form, _typeResult, _result, _$boxResponse) {
    var _this = this;
    if (_typeResult == 'produto-adicionado') {
      var $btnComprar = $(_this.config.selectorBtnBuy);

      $btnComprar.addClass('success').html('Produto adicionado!');

      setTimeout(function () {
        // _$form.find('.msg-response').slideUp(350);
        $btnComprar.removeClass('success').html($btnComprar.data('text-available'));
      }, 3500);

      setTimeout(function () {
        window.location.href = urlCart;
      }, 150);

    } else if (_typeResult == 'erro-adicionar') {
      var errorText = JSON.parse(_result.responseText);

      if (typeof(_$boxResponse) != 'undefined' && _$boxResponse.length > 0) {
        //console.info(errorText);

        _$boxResponse.addClass('error');
        _$boxResponse.removeClass('success');

        _$boxResponse.find('span').html(errorText.error);
        _$boxResponse.slideDown(350);

        setTimeout(function () {
          _$boxResponse.slideUp(350);
        }, 3500);
      }
    }
  },
  addItemResultDefaultAssinatura: function (_$form, _typeResult, _result, _$boxResponse) {
    var _this = this;
    if (_typeResult == 'produto-adicionado') {
      var $btnComprar = _$form.find(_this.config.selectorBtnBuyAssinatura);

      $btnComprar.addClass('success').html('Adicionado!');

      setTimeout(function () {
        // _$form.find('.msg-response').slideUp(350);
        $btnComprar.removeClass('success').html($btnComprar.data('text-available'));
      }, 3500);

      setTimeout(function () {
        window.location.href = urlAssinaturaCart;
      }, 150);

    } else if (_typeResult == 'erro-adicionar') {
      if (typeof _result == 'object') {
        var errorText = _result;
      } else {
        var errorText = JSON.parse(_result);
      }

      if (typeof (_$boxResponse) != 'undefined' && _$boxResponse.length > 0) {
        //console.info(errorText);

        _$boxResponse.addClass('error');
        _$boxResponse.removeClass('success');

        _$boxResponse.find('span').html(errorText.error);
        _$boxResponse.slideDown(350);
      }
    }
  },
  addItem: function (_$form, _$parent, addItemResult) {
    var _this = this;
    var $btnComprar = _$parent.find('[data-action="add-cart"]');
    var urlAdd = '/carrinho/adicionar';
    var urlUpdate = '/carrinho';
    var url = urlAdd;
    var form = _$form;
    var $boxResponse = _$parent.find('[data-form-product] .msg-response:not(.resp-validate)');

    //console.info('addItem');
    //console.info('addItem', _$form.serializeArray());

    if (!$btnComprar.hasClass('adding')) {
      $.ajax({
        url: url,
        type: 'POST',
        dataType: 'json',
        data: form,
        beforeSend: function () {
          $btnComprar.addClass('adding');
        }
      })
      .done(function(resp) {
        //console.log("success");
        //console.info(resp);

        if (typeof addItemResult == 'function') {
          addItemResult(_$form, 'produto-adicionado', resp, $boxResponse);
        } else {
          _this.addItemResultDefault(_$form, 'produto-adicionado', resp, $boxResponse);
        }
      })
      .fail(function(resp) {
        //console.log("error");
        //console.error(resp);
        //console.error(resp.responseText);
        //console.error(resp.responseText.error);

        if (typeof addItemResult == 'function') {
          addItemResult(_$form, 'erro-adicionar', resp, $boxResponse);
        } else {
          _this.addItemResultDefault(_$form, 'erro-adicionar', resp, $boxResponse);
        }
      })
      .always(function() {
        //console.log("complete");
        $btnComprar.removeClass('adding');
      });
    }
  },
  addItemAssinatura: function (_$form, _$parent, addItemResult) {
    var _this = this;
    var $btnComprar = _$parent.find(store.config.selectorBtnBuyAssinatura);
    var url = urlAssinaturaCartAdd;
    var form = _$form.serialize();
    var $boxResponse = _$parent.find(store.config.selectorFormProductAssinatura + ' .msg-response:not(.resp-validate)');
    var data = {};

    data.subscription_item = {
      quantity: _$form.find('[name="quantity"]').val(),
      sku: _$form.find('[name="sku"]').val(),
      extra: {
        vindi_plan_id: _$form.find('[name="extra[vindi_plan_id]"]').val()
      }
    }

    //console.info('addItemAssinatura');
    //console.info('addItemAssinatura', data);
    //console.info('addItemAssinatura', JSON.stringify(data));

    if (!$btnComprar.hasClass('adding')) {
      $.ajax({
        url: url,
        type: 'POST',
        // dataType: 'json',
        contentType: 'application/json',
        data: JSON.stringify(data),
        xhrFields: { withCredentials: true },
        beforeSend: function () {
          $btnComprar.addClass('adding');
        }
      })
        .done(function (resp) {
          //console.log("success");
          //console.info(resp);

          if (typeof addItemResult == 'function') {
            addItemResult(_$form, 'produto-adicionado', resp, $boxResponse);
          } else {
            _this.addItemResultDefaultAssinatura(_$form, 'produto-adicionado', resp, $boxResponse);
          }
        })
        .fail(function (xhr, status, error) {
          //console.log("error");
          //console.error(xhr);
          //console.error(status);
          //console.error(error);

          var resp = {
            error: 'Houve um problema ao adicionar. Tente mais tarde ou entre em contato.',
          }

          if (typeof addItemResult == 'function') {
            addItemResult(_$form, 'erro-adicionar', resp, $boxResponse);
          } else {
            _this.addItemResultDefaultAssinatura(_$form, 'erro-adicionar', resp, $boxResponse);
          }
        })
        .always(function () {
          //console.log("complete");
          $btnComprar.removeClass('adding');
        });
    }
  },
  deleteItem: function (_itemId, _$item, removeItemResult) {
    var _this = this;

    if (!_$item.hasClass('removing')) {
      $.ajax({
        url: '/carrinho',
        type: 'POST',
        dataType: 'json',
        data: {
          '_method': 'delete',
          'item_id': _itemId
        },
        beforeSend: function () {
          _$item.addClass('removing');
        }
      })
      .done(function(_cart) {
        //console.log("success");

        if (typeof removeItemResult == 'function') {
          removeItemResult(_$item, _cart);
        }
      })
      .fail(function(error) {
        //console.log("erro ao remover", error.responseText);
      })
      .always(function() {
        _$item.removeClass('removing');
      });
    }
  },
  setMsgResponse: function (_msg, _type, _$parent) {
    /*
      O tipo pode conter um dos 3 valores: success, warning, error ou CLEAR.
      O type CLEAR limpa as mensagens e faz sumir a mensagem
    */

    // Verifica se não há mais de uma mensagem
    // caso tenha, gera um html para cada mensagem
    if (Array.isArray(_msg)) {
      var msgArr = _msg;
      _msg = '';
      for (var i = msgArr.length - 1; i >= 0; i--) {
        _msg += '<span class="msg error">' + msgArr[i] + '</span>';
      }
    }

    _$parent
      .find('[data-msg-retorno]')
        .removeClass('success')
        .removeClass('warning')
        .removeClass('error');

    _$parent.find('[data-msg-retorno] [data-msg]').empty();

    if (_type != 'clear') {
      _$parent.find('[data-msg-retorno]').addClass(_type);
      _$parent.find('[data-msg-retorno] [data-msg]').html(_msg);
    }
  },
  updateCartCount: function (_itemsCount) {
    var _this = this;

    // $(_this.cartCount.selector).empty().text(_itemsCount);

    $(_this.config.cartCount.attr).data('cart-count-attr', _itemsCount);
    $(_this.config.cartCount.attr).attr('data-cart-count-attr', _itemsCount);

    $(_this.config.cartCount.text).html(_itemsCount);
    $(_this.config.cartCount.textLabel).html(_itemsCount > 1 ? 'itens' : 'item');
  },
  submitForm: function (_$form) {

    _$form.find('[name="reply_to"]').val(_$form.find('[name="email"]').val());

    if (!_$form.hasClass('sending')) {
      $.ajax({
        url: '/webform',
        type: 'POST',
        data: _$form.serialize(),
        beforeSend: function () {
          _$form.addClass('sending');
        }
      })
      .done(function() {
        // console.info('foi');
        // store.setMsgResponse('Mensagem enviada com sucesso!', 'success', _$form);
        _$form.find('[data-msg-retorno] [data-msg-success]').addClass('visible');
        _$form.find('[data-msg-retorno] [data-msg-error]').removeClass('visible');
        _$form.find("button[type=submit]").text('Enviado');

        setTimeout(function() {
          _$form.find("button[type=submit]").text('Enviar');
        }, 3500);
        _$form[0].reset();
      })
      .fail(function() {
        // console.info('foi, mas deu ruim');
        _$form.find('[data-msg-retorno] [data-msg-success]').removeClass('visible');
        _$form.find('[data-msg-retorno] [data-msg-error]').addClass('visible');
        _$form.find("button[type=submit]").text('Falha ao enviar');
        setTimeout(function() {
          _$form.find("button[type=submit]").text('Enviar');
        }, 3500);
        // store.setMsgResponse('Houve um problema ao enviar sua mensagem, tente novamente! Ou entre em contato conosco pelo telefone (21) 99644-6925 ', 'error', $form);
      })
      .always(function() {
        //console.log("complete");
        _$form.removeClass('sending');
      });
    }
  },
  login: {
    validateLogin: function (_$form) {
      var validated = true;
      var errorsTxt = [];

      if (_$form.find('[name="email"]').val() == '') {
        validated = false;
        errorsTxt.push('Informe seu email!');
      }

      if (_$form.find('[name="password"]').val() == '') {
        validated = false;
        errorsTxt.push('Informe a senha!');
      }

      return {validated: validated, errors: errorsTxt};
    },
    validateRegister: function (_$form) {
      var validated = true;
      var errorsTxt = [];

      if (_$form.find('[name="email"]').val() == '') {
        validated = false;
        errorsTxt.push('Informe seu email!');
      }

      if (_$form.find('[name="password"]').val() == '') {
        validated = false;
        errorsTxt.push('Informe uma senha!');
      }

      if (_$form.find('[name="password"]').val() != '') {
        var pass = _$form.find('[name="password"]').val();
        var confirmationPass = _$form.find('[name="password_confirmation"]').val();

        if (pass != confirmationPass) {
          validated = false;
          errorsTxt.push('Senha e confirmação são diferentes!');
        }
      }

      return {validated: validated, errors: errorsTxt};
    },
    validateRecover: function (_$form) {
      var validated = true;
      var errorsTxt = [];

      if (_$form.find('[name="email"]').val() == '') {
        validated = false;
        errorsTxt.push('Informe seu email!');
      }

      return {validated: validated, errors: errorsTxt};
    },
    logar: function (_$form) {
      if (!_$form.hasClass('sending')) {
        $.ajax({
          url: '/entrar',
          type: 'POST',
          dataType: "json",
          data: _$form.serialize(),
          beforeSend: function () {
            _$form.addClass('sending');
          }
        })
        .done(function(resp) {
          //console.log("success", resp);

          if (resp.error) {
            store.setMsgResponse(resp.error, 'error', _$form);
          }

          if (resp.client) {
            window.location.href = resp.redirect_to;
          }
        })
        .fail(function(resp) {
          //console.error("error", error.responseText);
        })
        .always(function() {
          //console.log("complete");
          _$form.removeClass('sending');
        });
      }
    },
    recoverPassord: function (_$form) {
      if (!_$form.hasClass('sending')) {
        $.ajax({
          url: '/recuperar_senha',
          type: 'POST',
          dataType: "json",
          data: _$form.serialize(),
          beforeSend: function () {
            _$form.addClass('sending');
          }
        })
        .done(function(resp) {
          //console.log("success", resp);

          if (resp.error) {
            store.setMsgResponse(resp.error, 'error', _$form);
          }

          if (resp.ok) {
            store.setMsgResponse(resp.ok, 'success', _$form);
          }

          /*if (resp.client) {
            window.location.href = resp.redirect_to;
          }*/
        })
        .fail(function(resp) {
          //console.error("error", error.responseText);
        })
        .always(function() {
          //console.log("complete");
          _$form.removeClass('sending');
        });
      }
    },
  },
}

var template_store = {
  setMenuMobile: function () {
    $("#menu-mobile").mmenu(
    {
      // slidingSubmenus: false,
      extensions: [
        "pagedim-black"
      ],
      navbar: {
        add: true
      }
    },
    {
      // configuration
      offCanvas: {
        pageSelector: "#wrapper"
      }
    });

    mmenu = $("#menu-mobile").data('mmenu');

    $('[data-action="open-menu-mobile"]').on('click', function(event) {
      event.preventDefault();

      if ($("#menu-mobile").hasClass('mm-opened')) {
        mmenu.close();
      } else {
        mmenu.open();
      }
    });
  },
  dropdownHeaderItens: function() {

    var $menu = $('#menu-desk');

    if ($menu.length > 0){
      function activateSubmenu(row) {
        var $row = $(row),
            submenuId = $row.data('submenuId'),
            $submenu = $('#' + submenuId);
  
        //console.log($submenu)
        $submenu.addClass('active');
        // Keep the currently activated row's highlighted look
        $row.find('.menu-title').addClass('maintainHover');
      }
      
      function deactivateSubmenu(row) {
        var $row = $(row),
            submenuId = $row.data('submenuId'),
            $submenu = $('#' + submenuId);
  
        $submenu.removeClass('active');
        // Hide the submenu and remove the row's highlighted look
        $row.find('.menu-title').removeClass('maintainHover');
      }
  
      $menu.menuAim({
        activate: activateSubmenu,
        deactivate: deactivateSubmenu
      });
  
      // remove os itens ativos ao fechar o menu
      var menu = document.getElementById('menu-desk');
      menu.addEventListener('transitionend', function(e){
        //console.log(e.target, e.propertyName)
        if (e.target == menu && e.propertyName == 'visibility') {
          //console.log('isso!!!')
          var submenus = document.querySelectorAll('.has-submenu .submenu');
          function removeActive(el, index, array) {
            //console.log(el)
            el.classList.remove('active');
          }
          submenus.forEach(removeActive);
        }
      })
    }


  },
  /* 
    Manda um ajax para o form de avise-me e também para um form da plataforma para o cliente receber um email
  */
  submitFormNotify: function (_$form) {
    var formData = _$form.serialize();

    if (!_$form.hasClass('sending')) {
      $.ajax({
        url: _$form.attr('action'),
        type: 'post',
        dataType: 'json',
        data: formData,
        beforeSend: function () {
          _$form.addClass('sending');
        }
      })
        .done(function (resp) {
          //console.log("success");
          //console.info(resp);

          var msgSuccess = 'Você receberá um e-mail quando o produto estiver disponível';

          // Envia um email para o cliente saber que o usuário solicitou o avise-me
          $.ajax({
            url: '/webform',
            type: 'POST',
            data: {
              key: _$form.find('[name="key"]').val(),
              reply_to: _$form.find('[name="email"]').val(),
              email: _$form.find('[name="email"]').val(),
              product_name: _$form.find('[name="nome"]').val(),
              referencia: _$form.find('[name="referencia"]').val(),
              sku: _$form.find('[name="sku"]').val(),
            },
          })
            .done(function (resp) {
              _$form.find("button[type=submit]").text("Enviado");
              setTimeout(function () {
                _$form.find("button[type=submit]").text("Enviar");
              }, 3500);
              _$form[0].reset();
            })
            .fail(function (error) {
              _$form.find("button[type=submit]").text("Falha ao enviar");
              setTimeout(function () {
                _$form.find("button[type=submit]").text("Enviar");
              }, 3500);
            })
            .always(function () {
            })

          if (resp.error) {
            _$form.find('.msg-response').removeClass('happy').addClass('error');
            _$form.find('.msg-response span').html(resp.error);
            _$form.find('.msg-response').slideDown(350);

            setTimeout(function () {
              _$form.find('.msg-response').removeClass('happy').removeClass('error');
              _$form.find('.msg-response span').empty();
            }, 3500);

          } else {
            _$form.find('.msg-response').addClass('happy').removeClass('error');
            _$form.find('.msg-response span').html(msgSuccess);

            setTimeout(function () {
              _$form.find('.msg-response').removeClass('happy').removeClass('error');
              _$form.find('.msg-response span').empty();
            }, 3500);

          }
        })
        .fail(function (resp) {
          //console.log("error");
          //console.error(resp);
          //console.error(resp.responseText);
          //console.error(resp.responseText.error);

          var errorText = JSON.parse(resp.responseText);
          //console.info(errorText);


          _$form.find('.msg-response').removeClass('happy');
          _$form.find('.msg-response span').html(errorText.error);
          _$form.find('.msg-response').slideDown(350);

          setTimeout(function () {
            $_$form.find('.msg-response').slideUp(350);
          }, 3500);
        })
        .always(function () {
          _$form.removeClass('sending');
        });
    }
  },
  /* 
    Função que executa o comportamento de quando o produto é adicionado no carrinho
  */
  addItemResult: function (_$form, _typeResult, _result, _$boxResponse) {
    var _this;

    if (_typeResult == 'produto-adicionado') {
      var $btnComprar = _$form.find(store.config.selectorBtnBuy);

      $btnComprar.addClass('success').html(getText(language));

      setTimeout(function () {
        // _$form.find('.msg-response').slideUp(350);
        $btnComprar.removeClass('success').html($btnComprar.data('text-available'));
      }, 3500);

      if ($body.width() > 768) {
        if (store.config.addToCartOpenCartpopup) {
          template_store.headerCart.loadCart(_result);
          template_store.headerCart.show();
        } else {
          setTimeout(function () {
            window.location.href = urlCart;
          }, 150);
        }
      } else {
        if (store.config.addToCartOpenCartpopupMobile) {
          template_store.headerCart.loadCart(_result);
          template_store.headerCart.show();
        } else {
          setTimeout(function () {
            window.location.href = urlCart;
          }, 150);
        }
      }

    } else if (_typeResult == 'erro-adicionar') {
      var errorText = JSON.parse(_result.responseText);

      if (typeof (_$boxResponse) != 'undefined' && _$boxResponse.length > 0) {
        $('html,body').animate({
          scrollTop: _$boxResponse.offset().top
        }, '250');

        //console.info(errorText);

        _$boxResponse.addClass('error');
        _$boxResponse.removeClass('success');

        _$boxResponse.find('span').html(errorText.error);
        _$boxResponse.slideDown(350);

        setTimeout(function () {
          _$boxResponse.slideUp(350);
        }, 3500);
      }
    }
  },
  carrosselProdutos: function(){
    $('.produtos').each(function(index, el) {
      var $this = $(this);
      var swiper = new Swiper($(el).find('[data-produtos]'), {
        slidesPerView: 5,
        spaceBetween: 10,
        navigation: {
          nextEl: $(el).find('.swiper-button-next'),
          prevEl: $(el).find('.swiper-button-prev'),
        },
        breakpoints: {
          320: {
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
        }
      });
    })
  },
  promo: function () {
    var topBanner = new Swiper('[data-slider="promo"]', {
      spaceBetween: 10,
      slidesPerView: 1,
      autoplay: {
        delay: 5000,
      },
      loop: true
    });
  },
  home: {
    init: function () {
      var swiper = new Swiper('.fullbanner.desktop', {
        // speed: 5000,
        autoplay:
        {
          delay: 5000,
        },
        navigation: {
          nextEl: $('.fullbanner.desktop').find('.swiper-button-next'),
          prevEl: $('.fullbanner.desktop').find('.swiper-button-prev'),
        },
        pagination: {
          el: $('.fullbanner.desktop').find('.swiper-pagination'),
        },
      });
      var swiper = new Swiper('.fullbanner.mobile', {
        autoplay:
        {
          delay: 5000,
        },
        navigation: {
          nextEl: $('.fullbanner.mobile').find('.swiper-button-next'),
          prevEl: $('.fullbanner.mobile').find('.swiper-button-prev'),
        }, 
        pagination: {
          el: $('.fullbanner.mobile').find('.swiper-pagination'),
        },
      });
      var swiper = new Swiper('[data-parcerias]', {
        slidesPerView: 6,
        spaceBetween: 10,
        navigation: {
          nextEl: $('.parcerias').find('.swiper-button-next'),
          prevEl: $('.parcerias').find('.swiper-button-prev'),
        },
        breakpoints: {
          320: {
            slidesPerView: 2,
          },
          640: {
            slidesPerView: 3,
          },
          768: {
            slidesPerView: 4,
          },
          1024: {
            slidesPerView: 5,
          },
        }
      });

      $('[data-servico]').on('click', function(e){
        e.preventDefault();
        
        $('[data-servico]').removeClass('active');
        $('.servico').removeClass('active');

        var id = $(this).attr('href');

        $(id).addClass('active');
        $(this).addClass('active');
      })

      $('#wrapper > div.top-header-mobile > div > p > br').css('display', 'none');
    }
  },
  product: {
    $sectionProduct: $('[data-section-product]'),
    $wrapperImages: $('[data-section-product]').find('[data-product-images]'),
    $sliderProduct: $('[data-section-product]').find('[data-product-images] [data-main-slider]'),
    $thumbsProduct: $('[data-section-product]').find('[data-product-images] [data-slider-thumbs]'),
    sliderProduct: [],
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

        $imagesWithoutSkus
          .removeClass('inactive')
          .addClass('active');

        $thumbsWithoutSkus
          .removeClass('inactive')
          .addClass('active');
      } else {
        /* 
          Percorre todas as variantes
        */
        for (var i = 0; i < variants.length; i++) {
          if (variants[i].main) {
            //console.info(variants[i]);

            // Procura a imagem que contém o sku e a exibe
            _this.$sliderProduct.find('[data-image][data-skus-image*="' + variants[i].sku + '"]')
              .addClass('active')
              .removeClass('inactive');

            _this.$thumbsProduct.find('[data-image-thumb][data-skus-image*="' + variants[i].sku + '"]')
              .addClass('active')
              .removeClass('inactive');
          }
        }
      }
    },
    init: function () {
      var _this = this;
      _this.showFirstImages();
      $('body').on('click', function (event) {
        if ($('.prod-option').hasClass('open')){
          if(event.target.className!='option-title' && event.target.className!='prod-option' && event.target.className!='fa fa-angle-down' && event.target.className!='text-size' && event.target.className!='nome-cor'){
            $('.prod-option').removeClass('open');
          }
        }        
      });

      $('.share').on('click', function(){
        $('.share-container').toggleClass('active');
      })

      $('.abre-parcelamento').on('click', function(){
        $('.modal-parcelamento').addClass('open');
        $('.overlay-modal-parcelamento').addClass('open');
      })

      $('.overlay-modal-parcelamento').on('click', function(){
        $('.modal-parcelamento').removeClass('open');
        $('.overlay-modal-parcelamento').removeClass('open');
      })

      $('.modal-parcelamento .close').on('click', function(){
        $('.modal-parcelamento').removeClass('open');
        $('.overlay-modal-parcelamento').removeClass('open');
      })

      $('.title-descricao').on('click', function(){
        $(this).toggleClass('open');
        var el = $(this).closest('.item-descricao');
        if ($(el).height() > 40){
          $(el).css('height', 40)
        } else {
          var height = $(el).find('.title-descricao').height() + $(el).find('.content').height() + 40;
          $(el).css('height', height)
        }
      })

      var galleryThumbs = new Swiper(template_store.product.$thumbsProduct, {
        spaceBetween: 10,
        slidesPerView: 4,
        freeMode: true,
        watchSlidesVisibility: true,
        watchSlidesProgress: true,
        navigation: {
          nextEl: $('.wrapper-thumbs').find('.swiper-button-next'),
          prevEl: $('.wrapper-thumbs').find('.swiper-button-prev'),
        },
      });
      var galleryTop = new Swiper(template_store.product.$sliderProduct, {
        spaceBetween: 10,
        autoHeight: true,
        loop: true,
        simulateTouch: false,
        navigation: {
          nextEl: $('.wrapper-slider').find('.swiper-button-next'),
          prevEl: $('.wrapper-slider').find('.swiper-button-prev'),
        },
      });

      this.sliderProduct.push(galleryTop);
      this.sliderProduct.push(galleryThumbs);

      $('[data-image-thumb]').on('click', function () {
        //console.log('oie');
        //console.log($(this).data('index'));
        galleryTop.slideTo($(this).data('index') + 1);
      });

      $(document).on('submit', store.config.selectorFormProduct, function (event) {
        event.preventDefault();

        var $form = $(this);
        var $parent = $form.closest(store.config.selectorWrapperProduct);

        var $btnComprar = $parent.find(store.config.selectorBtnBuy);

        var respValidated = store.validateFormProduct($form);
        var $boxResponse = $parent.find('.resp-validate');

        if (respValidated.validated) {
          store.addItem($form.serialize(), $parent);
        } else {
          //console.info('não foi');
          store.setRespValidateProduct(respValidated, $form, $boxResponse);
        }
      });
    }
  },
  login: {
    init: function () {
      $('[data-content-login]').each(function(index, el) {
        // Animação
        $(el).on('click', '[data-forget-password]', function(event) {
          event.preventDefault();
          $(el).find('.wrapper-form-login').animate({height: 'toggle'}, 500);
          $(el).find('.wrapper-form-recover').animate({height: 'toggle'}, 500);
        });

        $(el).on('click', '[data-forget-password-back]', function(event) {
          event.preventDefault();
          $(el).find('.wrapper-form-login').animate({height: 'toggle'}, 500);
          $(el).find('.wrapper-form-recover').animate({height: 'toggle'}, 500);
        });

        $(el).on('submit', '[data-form-login]', function(event) {
          event.preventDefault();

          var $form = $(this);
          var respValidated = store.login.validateLogin($form);

          if (respValidated.validated) {
            store.login.logar($form);
          } else {
            store.setMsgResponse(respValidated.errors, 'error', $(this));
          }
        });

        $(el).on('submit', '[data-form-register]', function(event) {
          event.preventDefault();

          var $form = $(this);
          var respValidated = store.login.validateRegister($form);

          if (respValidated.validated) {
            store.login.logar($form);
          } else {
            store.setMsgResponse(respValidated.errors, 'error', $(this));
          }
        });

        $(el).on('submit', '[data-form-recover]', function(event) {
          event.preventDefault();

          var $form = $(this);
          var respValidated = store.login.validateRecover($form);

          if (respValidated.validated) {
            store.login.recoverPassord($form);
          } else {
            store.setMsgResponse(respValidated.errors, 'error', $(this));
          }
        });
      });
    }
  },
  tag: {
    init: function() {
      $('.ver-todos').on('click', function(){
        if($(this).closest('.panel').find('ul').height() == 270) {
          $(this).closest('.panel').find('ul').css('max-height', 'none');
          $(this).text('Ocultar');
        } else {
          $(this).closest('.panel').find('ul').css('max-height', '270px');
          $(this).text('Ver todos');
          $('html,body').animate({
            scrollTop: $(this).closest('.panel').offset().top
          }, '250');
        }
      })
      $('.item-compre-junto .check').on('click', function(){
        $(this).closest('.item-compre-junto').toggleClass('active');
      })
      $('.filter-mobile .filtro').on('click', function(){
        $('.filters').addClass('open-filtro');
      })
      $('.filter-mobile .categorias').on('click', function(){
        $('.filters').addClass('open-categorias');
      })
      $('.filters .close').on('click', function(){
        $('.filters').removeClass('open-categorias');
        $('.filters').removeClass('open-filtro');
      })
    }
  },
  page: {
    init: function(){
      $('[data-place]').on('click', function(){
        $('[data-place]').removeClass('active');
        $(this).addClass('active');
        var image = $(this).data('image');
        var description = $(this).data('description');
        $('.image img').attr('src', image);
        $('.text').html(description);
      });
      $(document).ready(function(){
        $('[data-place]').first().click();
      });
      $('.links a').on('click', function(e){
        //console.log($(this).attr('href'))
        e.preventDefault();

        $('.links a').removeClass('active');
        $(this).addClass('active');

        $('.conteudo').removeClass('active');
        $($(this).attr('href')).addClass('active');
      });

      var hash_url = document.location.hash;
      if (hash_url != '') {
        tab_to_open = hash_url.split('#')[1];
        
        $('.links a').removeClass('active');
        $('[href="#' + tab_to_open + '"]').addClass('active');

        $('.conteudo').removeClass('active');
        $('#' + tab_to_open).addClass('active');
      }
    }
  },
  init: function () {
    this.setMenuMobile();
    this.dropdownHeaderItens();
    this.carrosselProdutos();
    this.promo();

    // $(window).scroll(function(event){
    //   if ($(window).scrollTop() > 250) {
    //     $("header").addClass('fixed');       
    //   } else {
    //     $("header").removeClass('fixed');
    //   }
    // });

    $('.prod-option.option-1 .option-title').on('click', function(){
      $('.prod-option.option-2').removeClass('open');
      $('.prod-option.option-3').removeClass('open');
      $(this).closest('.prod-option').toggleClass('open');
    });
    $('.prod-option.option-2 .option-title').on('click', function(){
      $('.prod-option.option-1').removeClass('open');
      $('.prod-option.option-3').removeClass('open');
      $(this).closest('.prod-option').toggleClass('open');
    });
    $('.prod-option.option-3 .option-title').on('click', function(){
      $('.prod-option.option-1').removeClass('open');
      $('.prod-option.option-2').removeClass('open');
      $(this).closest('.prod-option').toggleClass('open');
    });

    $('[data-add-product-compre-junto] [data-attribute-value]'). on('click', function(){

      $(this).closest('.prod-option').removeClass('open');
      $(this).closest('.prod-option').find('[data-text-option]').text($(this).data('attribute-value'));

    })

    $('[name="attribute-cor"]').on('change', function(){
      var property1 = $(this).closest('[data-add-product-compre-junto]').find('[name="attribute-cor"]:checked').val();
      //console.log(property1);
      var property2 = $(this).closest('[data-add-product-compre-junto]').find('[name="attribute-tamanho"]:checked').val();
      //console.log(property2);
      var property3 = $(this).closest('[data-add-product-compre-junto]').find('[name="attribute-voltagem"]:checked').val();
      //console.log(property3);

      //console.log($(this).closest('[data-add-product-compre-junto]').find('[data-atributos]').find('[data-property1="' + property1 + '"][data-property2="' + property2 + '"][data-property3="' + property3 + '"]'));

      if ($(this).closest('[data-add-product-compre-junto]').find('[data-atributos]').find('[data-property1="' + property1 + '"][data-property2="' + property2 + '"][data-property3="' + property3 + '"]').length > 0){
        $(this).closest('[data-add-product-compre-junto]').find('[name="sku"]').val($(this).closest('[data-add-product-compre-junto]').find('[data-atributos]').find('[data-property1="' + property1 + '"][data-property2="' + property2 + '"][data-property3="' + property3 + '"]').data('sku'));
        $(this).closest('[data-add-product-compre-junto]').find('[data-aviso]').text("");
      } else {
        $(this).closest('[data-add-product-compre-junto]').find('[name="sku"]').val("");
        $(this).closest('[data-add-product-compre-junto]').find('[data-aviso]').text("Selecione as opções desejadas");
      }
    })

    $('[name="attribute-tamanho"]').on('change', function(){
      if ($(this).closest('[data-add-product-compre-junto]').find('[name="attribute-cor"]:checked').val() != undefined){
        var property1 = $(this).closest('[data-add-product-compre-junto]').find('[name="attribute-cor"]:checked').val();
      } else {
        var property1 = "";
      }

      if ($(this).closest('[data-add-product-compre-junto]').find('[name="attribute-tamanho"]:checked').val() != undefined){
        var property2 = $(this).closest('[data-add-product-compre-junto]').find('[name="attribute-tamanho"]:checked').val();
      } else {
        var property2 = "";
      }

      if ($(this).closest('[data-add-product-compre-junto]').find('[name="attribute-voltagem"]:checked').val() != undefined){
        var property3 = $(this).closest('[data-add-product-compre-junto]').find('[name="attribute-voltagem"]:checked').val();
      } else {
        var property3 = "";
      }
      
      //console.log(property1);
      //console.log(property2);
      //console.log(property3);

      //console.log($(this).closest('[data-add-product-compre-junto]').find('[data-atributos]').find('[data-property1="' + property1 + '"][data-property2="' + property2 + '"][data-property3="' + property3 + '"]'));

      if ($(this).closest('[data-add-product-compre-junto]').find('[data-atributos]').find('[data-property1="' + property1 + '"][data-property2="' + property2 + '"][data-property3="' + property3 + '"]').length > 0){
        $(this).closest('[data-add-product-compre-junto]').find('[name="sku"]').val($(this).closest('[data-add-product-compre-junto]').find('[data-atributos]').find('[data-property1="' + property1 + '"][data-property2="' + property2 + '"][data-property3="' + property3 + '"]').data('sku'));
        $(this).closest('[data-add-product-compre-junto]').find('[data-aviso]').text("");
      } else {
        $(this).closest('[data-add-product-compre-junto]').find('[name="sku"]').val("");
        $(this).closest('[data-add-product-compre-junto]').find('[data-aviso]').text("Selecione as opções desejadas");
      }
    })

    $('[name="attribute-voltagem"]').on('change', function(){
      var property1 = $(this).closest('[data-add-product-compre-junto]').find('[name="attribute-cor"]:checked').val();
      //console.log(property1);
      var property2 = $(this).closest('[data-add-product-compre-junto]').find('[name="attribute-tamanho"]:checked').val();
      //console.log(property2);
      var property3 = $(this).closest('[data-add-product-compre-junto]').find('[name="attribute-voltagem"]:checked').val();
      //console.log(property3);

      //console.log($(this).closest('[data-add-product-compre-junto]').find('[data-atributos]').find('[data-property1="' + property1 + '"][data-property2="' + property2 + '"][data-property3="' + property3 + '"]'));

      if ($(this).closest('[data-add-product-compre-junto]').find('[data-atributos]').find('[data-property1="' + property1 + '"][data-property2="' + property2 + '"][data-property3="' + property3 + '"]').length > 0){
        $(this).closest('[data-add-product-compre-junto]').find('[name="sku"]').val($(this).closest('[data-add-product-compre-junto]').find('[data-atributos]').find('[data-property1="' + property1 + '"][data-property2="' + property2 + '"][data-property3="' + property3 + '"]').data('sku'));
        $(this).closest('[data-add-product-compre-junto]').find('[data-aviso]').text("");
      } else {
        $(this).closest('[data-add-product-compre-junto]').find('[name="sku"]').val("");
        $(this).closest('[data-add-product-compre-junto]').find('[data-aviso]').text("Selecione as opções desejadas");
      }
    })

    $('[data-finalizar-pedido]').on('click', function(){
      $('.item-compre-junto.active').each(function(index, element){
        store.addItem($(element).find('[data-add-product-compre-junto]').serialize(), $(element))
      });
    })

    $('[data-webform]').on('submit', function(event) {
      event.preventDefault();

      var honeyPot = $(this).find('[name="honeypot"]');

      if (honeyPot.length > 0) {
        if (honeyPot.val() != '') {
          console.info('ROBOT DETECTED');
          return false;
        }
      }
      store.submitForm($(this));
    });

    $('.mais-informacoes').on('click', function(){
      if ($('.menu-mais-informacoes').height() == 0){
        var height = $('.menu-mais-informacoes').find('.content').height() + 81;
        $('.menu-mais-informacoes').css('height', height);
        $(this).addClass('open');
        $(this).html('Menos informações <i class="fa fa-angle-down" aria-hidden="true"></i>');
      } else {
        $('.menu-mais-informacoes').css('height', 0);
        $(this).removeClass('open');
        $(this).html('Mais informações <i class="fa fa-angle-down" aria-hidden="true"></i>');
      }
    })
  }
}
$(function (){
  template_store.init();

  if (page == 'home') {
    template_store.home.init();
  }

  if (page == 'product') {
    template_store.product.init();
  }

  if (page == 'tag') {
    template_store.tag.init();
  }

  if (page == 'login') {
    template_store.login.init();
  }

  if (page == 'page') {
    template_store.page.init();
  }
});

window.lazyLoadOptionsStore = {
  elements_selector: ".lazy",
  callback_load: function (el) {
    console.info('aqui 2', el);
    // template_store.initOnImagesLoading();

    $(el).removeClass('lazy--loading');
    $(el).addClass('lazy--loaded');
  },
  callback_finish: function () {
    console.info('aqui 333333333');
    // template_store.initOnImagesLoading();
  }
};

// Listen to the Initialized event
window.addEventListener('LazyLoad::Initialized', function (e) {
  // Get the instance and puts it in the lazyLoadInstance variable
  lazyLoadInstance = e.detail.instance;
  // template_store.initOnImagesLoading();

  console.info('aqui aqui aqui');
}, false);

var time = new Date().getTime(); 

var b = document.getElementsByTagName('body')[0];
var s = document.createElement("script");
var v = !("IntersectionObserver" in window) ? "8_17_0" : "10_19_0";
s.async = true; // This includes the script as async. See the "recipes" section for more information about async loading of LazyLoad.
s.src = "/javascripts/lazyload-" + v + ".min.js?" + time;
b.appendChild(s);


console.log('%c V' + '%cnda ' + '%c- Tecnologia em e-commerce', 'color: #b24c19; font-size: 45px;', 'color: #f88d5b; font-size: 45px;', 'color: #000; font-size: 25px;');
