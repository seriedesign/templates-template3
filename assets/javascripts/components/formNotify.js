const FormNotify = {
  submit: function (_$form) {
    var buttonInitialText = _$form.find('button[data-webform-button]').text();
    var buttonSucessMessage = "Enviado";
    var buttonErrorMessage = "Falha ao enviar";

    var formData = _$form.serialize();
  
    if (!_$form.hasClass('sending')) {
      $.ajax({
        url: _$form.attr('action'),
        type: 'post',
        dataType: 'json',
        data: formData,
        beforeSend: function () {
          _$form.addClass('sending');
        },
      })
      .done(function (resp) {
        //console.log("success");
        //console.info(resp);

        var msgSuccess =
          'Você receberá um e-mail quando o produto estiver disponível';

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
            _$form.find('button[type=submit]').text(buttonSucessMessage);
            setTimeout(function () {
              _$form.find('button[type=submit]').text(buttonInitialText);
            }, 3500);
            _$form[0].reset();
          })
          .fail(function (error) {
            _$form.find('button[type=submit]').text(buttonErrorMessage);
            setTimeout(function () {
              _$form.find('button[type=submit]').text(buttonInitialText);
            }, 3500);
          })
          .always(function () {});

        if (resp.error) {
          _$form.find('.msg-response').removeClass('happy').addClass('error');
          _$form.find('.msg-response span').html(resp.error);
          _$form.find('.msg-response').slideDown(350);

          setTimeout(function () {
            _$form
              .find('.msg-response')
              .removeClass('happy')
              .removeClass('error');
            _$form.find('.msg-response span').empty();
          }, 3500);
        } else {
          _$form.find('.msg-response').addClass('happy').removeClass('error');
          _$form.find('.msg-response span').html(msgSuccess);

          setTimeout(function () {
            _$form
              .find('.msg-response')
              .removeClass('happy')
              .removeClass('error');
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
          _$form.find('.msg-response').slideUp(350);
        }, 3500);
      })
      .always(function () {
        _$form.removeClass('sending');
      });
    }
  },
}

export default FormNotify;
