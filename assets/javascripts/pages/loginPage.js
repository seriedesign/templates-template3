import Login from '../common/login';
import { setMsgResponse } from '../components/utilities';

const LoginPage = {
  init: function () {
    // default
    var e = $("[data-wrapper-login]"),
    t = $("[data-wrapper-form-register]"),
    a = $("[data-wrapper-form-login]");

    e.on("click", '[data-action="active-register"]', function () {
      e.removeClass("login-active"), e.addClass("register-active"), a.removeClass("active"), t.addClass("active");
    }),
    e.on("click", '[data-action="active-login"]', function () {
      e.removeClass("register-active"), e.addClass("login-active"), t.removeClass("active"), a.addClass("active");
    }),
    $("[data-content-login]").each(function (e, t) {
      $(t).on("click", "[data-forget-password]", function (e) {
        e.preventDefault(), $(t).find(".wrapper-form-login").animate({ height: "toggle" }, 500), $(t).find(".wrapper-form-recover").animate({ height: "toggle" }, 500);
      }),
      $(t).on("click", "[data-forget-password-back]", function (e) {
        e.preventDefault(), $(t).find(".wrapper-form-login").animate({ height: "toggle" }, 500), $(t).find(".wrapper-form-recover").animate({ height: "toggle" }, 500);
      }),
      $(t).on("submit", "[data-form-login]", function (e) {
        e.preventDefault();
        var t = $(this),
            a = Login.validateLogin(t);
        a.validated ? Login.logar(t) : setMsgResponse(a.errors, "error", $(this));
      }),
      $(t).on("submit", "[data-form-register]", function (e) {
        e.preventDefault();
        var t = $(this),
            a = Login.validateRegister(t);
        a.validated ? Login.logar(t) : setMsgResponse(a.errors, "error", $(this));
      }),
      $(t).on("submit", "[data-form-recover]", function (e) {
        e.preventDefault();
        var t = $(this),
            a = Login.validateRecover(t);
        a.validated ? Login.recoverPassord(t) : setMsgResponse(a.errors, "error", $(this));
      });
    }),
    $("[data-label-input]").on("focus", "input, textarea, select", function () {
      $(this).closest("[data-label-input]").find("label").addClass("on-focus");
    }),
    $("[data-label-input]").on("blur", "input, textarea, select", function () {
      $(this).closest("[data-label-input]").find("label").removeClass("on-focus");
    }),
    $("[data-label-input]").on("change", "input, textarea, select", function () {
      var e = $(this).closest("[data-label-input]"),
          t = e.find("label");
      e.removeClass("invalid"), e.removeClass("valid"), "" != $(this).val() ? t.addClass("not-empty") : t.removeClass("not-empty");
    });
  },
};

export default LoginPage;
