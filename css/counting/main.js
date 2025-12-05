$(document).ready(function () {
  ($.fn.animateNumbers = function (e, a, t, r) {
    return this.each(function () {
      var l = $(this),
        s = parseInt(l.text().replace(/,/g, ""));
      (a = void 0 === a || a),
        $({ value: s }).animate(
          { value: e },
          {
            duration: null == t ? 1e3 : t,
            easing: null == r ? "swing" : r,
            step: function () {
              l.text(Math.floor(this.value)),
                a &&
                  l.text(l.text().replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,"));
            },
            complete: function () {
              parseInt(l.text()) !== e &&
                (l.text(e),
                a &&
                  l.text(l.text().replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1,")));
            },
          }
        );
    });
  }),
    $(".counting-number").bind("inview", function (e, a, t, r) {
      var l = $(this);
      a &&
        (l.animateNumbers(l.data("digit"), !1, l.data("duration")),
        l.unbind("inview"));
    }),
    $(".contact").click(function () {
      var a = 0;
      if (
        ("" == $("#name").val()
          ? ($("#name").addClass("error"), (a = 1))
          : $("#name").removeClass("error"),
        "" == $("#email").val()
          ? ($("#email").addClass("error"), (a = 1))
          : $("#email").removeClass("error"),
        "" == $("#phone").val()
          ? ($("#phone").addClass("error"), (a = 1))
          : $("#phone").removeClass("error"),
        "" == $("#mktg").val()
          ? ($("#mktg").addClass("error"), (a = 1))
          : $("#mktg").removeClass("error"),
        "" == $("#time2call").val()
          ? ($("#time2call").addClass("error"), (a = 1))
          : $("#time2call").removeClass("error"),
        "" == $("#message").val()
          ? ($("#message").addClass("error"), (a = 1))
          : $("#message").removeClass("error"),
        a)
      )
        return (
          $(".alert").removeClass("successmsg"),
          $(".alert").addClass("errmsg"),
          $(".alert").html("All fields are mandatory."),
          $(".alert").fadeIn(),
          !1
        );
      $(".contact").fadeOut(),
        $.ajax({
          method: "GET",
          url: "ajax.php",
          data: {
            req: "sendDataToContact",
            frmName: $("#name").val(),
            frmEmail: $("#email").val(),
            frmPhone: $("#phone").val(),
            frmMktg: $("#mktg").val(),
            frmTime2Call: $("#time2call").val(),
            frmMessage: $("#message").val(),
            frmReferredBy: $("#referred_by").val(),
          },
        }).done(function (a) {
          a &&
            ("1" == a
              ? ($(".alert").addClass("successmsg"),
                $(".alert").removeClass("errmsg"),
                $(".alert").html("Message sent successfully."),
                $(".alert").fadeIn(),
                setTimeout(e, 3e3))
              : ($(".alert").addClass("errmsg"),
                $(".alert").removeClass("successmsg"),
                $(".submit").fadeIn(),
                $(".alert").html("Can't send message. Please try again.")));
        });
    });
  var e = function () {
    $(".enqf-in input[type=text]").val(""),
      $(".enqf-in input[type=select]").val(""),
      $(".enqf-in input[type=option]").val(""),
      $(".enqf-in textarea").val(""),
      $(".contact").fadeIn(),
      $(".academy").fadeIn(),
      $(".alert").fadeOut(),
      $(".alert").html("");
  };
});
