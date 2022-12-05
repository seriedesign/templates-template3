import FormNotify from '../components/formNotify';

const Webforms = {
  submitForm: function(_$form) {
    _$form.find('[name="reply_to"]').val(_$form.find('[name="email"]').val());

    if (!_$form.hasClass('sending')) {
      $.ajax({
        url: '/webform',
        type: 'POST',
        data: _$form.serialize(),
        beforeSend: function () {
          _$form.addClass('sending');
        },
      })
        .done(function () {
          // console.info('foi');
          _$form.find('[data-msg-retorno] [data-msg-success]').addClass('visible');
          _$form.find('[data-msg-retorno] [data-msg-error]').removeClass('visible');
          _$form[0].reset();
          setTimeout(() => {
            _$form.find('[data-msg-retorno] [data-msg-success]').removeClass('visible');
          }, 3500)
        })
        .fail(function () {
          // console.info('foi, mas deu ruim');
          _$form.find('[data-msg-retorno] [data-msg-success]').removeClass('visible');
          _$form.find('[data-msg-retorno] [data-msg-error]').addClass('visible');
          setTimeout(() => {
            _$form.find('[data-msg-retorno] [data-msg-error]').removeClass('visible');
          }, 3500)
        })
        .always(function () {
          console.log('complete');
          _$form.removeClass('sending');
        });
    }
  },
  submitWebForms: function () {
    const webForms = document.querySelectorAll('[data-webform]');

    webForms.length > 0 && webForms.forEach(form => {
      const
        button = form.querySelector('button'),
        fieldset = form.querySelector('fieldset'),
        msg = form.querySelector('[data-msg]');

      let vnda = form.querySelector('input[name="vnda"]');
      vnda.addEventListener('input', () => fieldset.setAttribute('disabled', true))

      button && button.addEventListener('click', () => validate())

      button && button.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') validate();
      })

      function validate() {
        let allowed = true;

        if (vnda.value == '') {
          vnda.setAttribute('required', false);
          const requiredFields = form.querySelectorAll('[required]:not([required=false])');

          requiredFields.forEach(input => {
            if (input.value == '') {
              allowed = false;
              showMessage(input);
            }

            if (input.type == 'checkbox' && input.checked == false) {
              allowed = false;
              showMessage(input);
            }

          })

          if (allowed) form.id == 'form-notify' ? FormNotify.submit($(form)) : Webforms.submitForm($(form))
        }
      }

      function showMessage(input) {
        msg.classList.add('visible');
        msg.innerText = 'Preencha os campos obrigatórios';

        input.classList.add('-emphasis')

        setTimeout(() => {
          msg.classList.remove('visible');
          msg.innerText = '';
          input.classList.remove('-emphasis')
        }, 2000)
      }
    })
  },

  init: function() {
    this.submitWebForms();
  }
}

export default Webforms;
