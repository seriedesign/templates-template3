import { setMsgResponse } from '../components/utilities';

// ===============================================================
// Ações de login
// ===============================================================
const auth = {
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

    return { validated: validated, errors: errorsTxt };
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

    return { validated: validated, errors: errorsTxt };
  },
  validateRecover: function (_$form) {
    var validated = true;
    var errorsTxt = [];

    if (_$form.find('[name="email"]').val() == '') {
      validated = false;
      errorsTxt.push('Informe seu email!');
    }

    return { validated: validated, errors: errorsTxt };
  },
  logar: function (_$form) {
    if (!_$form.hasClass('sending')) {
      $.ajax({
        url: '/entrar',
        type: 'POST',
        dataType: 'json',
        data: _$form.serialize(),
        beforeSend: function () {
          _$form.addClass('sending');
        },
      })
        .done(function (resp) {
          console.log('success', resp);

          if (resp.error) {
            setMsgResponse(resp.error, 'error', _$form);
          }

          if (resp.client) {
            window.location.href = resp.redirect_to;
          }
        })
        .fail(function (resp) {
          console.error('error', error.responseText);
        })
        .always(function () {
          console.log('complete');
          _$form.removeClass('sending');
        });
    }
  },
  recoverPassord: function (_$form) {
    if (!_$form.hasClass('sending')) {
      $.ajax({
        url: '/recuperar_senha',
        type: 'POST',
        dataType: 'json',
        data: _$form.serialize(),
        beforeSend: function () {
          _$form.addClass('sending');
        },
      })
        .done(function (resp) {
          console.log('success', resp);

          if (resp.error) {
            setMsgResponse(resp.error, 'error', _$form);
          }

          if (resp.ok) {
            setMsgResponse(resp.ok, 'success', _$form);
          }

          /*if (resp.client) {
            window.location.href = resp.redirect_to;
          }*/
        })
        .fail(function (resp) {
          console.error('error', error.responseText);
        })
        .always(function () {
          console.log('complete');
          _$form.removeClass('sending');
        });
    }
  },
};

export default auth;
