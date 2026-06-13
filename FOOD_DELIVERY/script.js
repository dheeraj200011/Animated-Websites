// AOS
AOS.init({ once: true, duration: 1000 });

$(document).ready(function () {
  $(".counter").counterUp({
    delay: 10,
    time: 2000,
  });
});

// owl carousel

$(document).ready(function () {
  $(".owl-carousel").owlCarousel({
    loop: true,
    margin: 20,
    nav: true,
    dots: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,

    responsive: {
      0: {
        items: 1,
      },
      768: {
        items: 2,
      },
      992: {
        items: 3,
      },
      1200: {
        items: 4,
      },
    },
  });
});
