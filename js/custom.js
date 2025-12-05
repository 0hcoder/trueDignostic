/* -------------------------------	
		 LOADER JS START
/* ----------------------------- */
$(window).on("load", function () {
  $(".loader").fadeOut("slow");
});
/* -------------------------------  
        SILDER UPDATES
/* ----------------------------- */
$("#heroo").owlCarousel({
  items: 1,
  nav: false,
  dots: false,
  autoplay: false,
  loop: false,

  //dots: true,
  navText: [
    "<i class='fa fa-angle-left'></i>",
    "<i class='fa fa-angle-right'></i>",
  ],
  mouseDrag: false,
  touchDrag: false,
});
// This js codes are for repeating slider text animations
var heroSection = $(".hero-section");
var heroSectionText = $(".hero-section-slide h2, .hero-section-slide p");
var heroSectionButton = $(".hero-section-slide a");
heroSection.on("translate.owl.carousel", function () {
  heroSectionText.removeClass("animated fadeInUp").css("opacity", "0");
  heroSectionButton.removeClass("animated fadeInDown").css("opacity", "0");
});
heroSection.on("translated.owl.carousel", function () {
  heroSectionText.addClass("animated fadeInUp").css("opacity", "1");
  heroSectionButton.addClass("animated fadeInDown").css("opacity", "1");
});

//ranking-slider
//Client Carousel
$("#student-speak").owlCarousel({
  //autoPlay: 5000, //Set AutoPlay to 5 seconds
  autoplay: true,
  //smartSpeed: 2000, // Default is 250
  items: 2, //Set Testimonial items
  loop: true,
  margin: 30,
  singleItem: true,
  touchDrag: true,
  mouseDrag: true,
  pagination: false,
  nav: false,
  dots: true,
  navText: [
    "<i class='fal fa-angle-left'></i>",
    "<i class='fal fa-angle-right'></i>",
  ],
  responsiveClass: true,
  responsive: {
    0: {
      items: 1,
    },
    600: {
      items: 1,
    },
    667: {
      items: 1,
    },
    768: {
      items: 2,
    },
    1000: {
      items: 2,
    },
  },
});

//Client Carousel
$("#partners-slider").owlCarousel({
  autoplay: true,
  items: 6, //Set Testimonial items
  loop: true,
  singleItem: true,
  touchDrag: true,
  mouseDrag: true,
  pagination: false,
  nav: false,
  dots: true,
  navText: [
    "<i class='fal fa-chevron-left'></i>",
    "<i class='fal fa-chevron-right'></i>",
  ],
  responsiveClass: true,
  responsive: {
    0: {
      items: 2,
    },
    480: {
      items: 2,
    },
    568: {
      items: 3,
    },
    600: {
      items: 3,
    },
    768: {
      items: 3,
    },
    1000: {
      items: 6,
    },
  },
});

//Client Carousel
$("#allies-slider").owlCarousel({
  autoplay: true,
  items: 5, //Set Testimonial items
  loop: true,
  singleItem: true,
  touchDrag: true,
  mouseDrag: true,
  pagination: false,
  nav: false,
  dots: true,
  navText: [
    "<i class='fal fa-chevron-left'></i>",
    "<i class='fal fa-chevron-right'></i>",
  ],
  responsiveClass: true,
  responsive: {
    0: {
      items: 2,
    },
    480: {
      items: 2,
    },
    568: {
      items: 2,
    },
    600: {
      items: 3,
    },
    768: {
      items: 3,
    },
    1000: {
      items: 4,
    },
  },
});

$("#accordion").on("hide.bs.collapse show.bs.collapse", (e) => {
  $(e.target).prev().find("i:last-child").toggleClass("fa-minus fa-plus");
});

$("#accordion").on("shown.bs.collapse", (e) => {
  $("html, body").animate(
    {
      scrollTop: $(e.target).prev().offset().top - 70,
    },
    400
  );
});
/* -------------------------------	
		 WOW ANIMATED JS START
/* ----------------------------- */

// Elements Animation
if ($(".wow").length) {
  var wow = new WOW({
    boxClass: "wow", // animated element css class (default is wow)
    animateClass: "animated", // animation css class (default is animated)
    offset: 0, // distance to the element when triggering the animation (default is 0)
    mobile: true, // trigger animations on mobile devices (default is true)
    live: true, // act on asynchronously loaded content (default is true)
  });
  wow.init();
}

/* -------------------------------	
		INPUT PLACEHOLDER
/* ----------------------------- */

$("input,textarea")
  .focus(function () {
    $(this)
      .data("placeholder", $(this).attr("placeholder"))

      .attr("placeholder", "");
  })
  .blur(function () {
    $(this).attr("placeholder", $(this).data("placeholder"));
  });

/* ---------------------	
		back-top
/* --------------------- */

if ($("#back-top").length) {
  var scrollTrigger = 100, // px
    backToTop = function () {
      var scrollTop = $(window).scrollTop();

      if (scrollTop > scrollTrigger) {
        $("#back-top").addClass("show");
      } else {
        $("#back-top").removeClass("show");
      }
    };

  backToTop();

  $(window).on("scroll", function () {
    backToTop();
  });

  $("#back-top").on("click", function (e) {
    e.preventDefault();

    $("html,body").animate(
      {
        scrollTop: 0,
      },
      700
    );
  });
}

/* ---------------------    

        STICKY NAV

/* --------------------- */

var stickyNavTop = $("#header").offset().top;
var stickyNav = function () {
  var scrollTop = $(window).scrollTop();
  if (scrollTop > stickyNavTop) {
    $("#header").addClass("sticky");
  } else {
    $("#header").removeClass("sticky");
  }
};

stickyNav();

$(window).scroll(function () {
  stickyNav();
});

$('a[href^="#applyBox"]').on("click", function (event) {
  var target = $(this.getAttribute("href"));
  if (target.length) {
    event.preventDefault();
    $("html, body").stop().animate(
      {
        scrollTop: target.offset().top,
      },
      1000
    );
  }
});

$(document).scroll(function () {
  var y = $(this).scrollTop();
  if (y > 300) {
    $("#sideNavi").fadeIn();
  } else {
    $("#sideNavi").fadeOut();
  }
});
