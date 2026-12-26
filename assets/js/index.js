//**********************Variables***************************************************
var heroSection = document.getElementById("hero-section");
var heroLink = document.querySelector("#header .nav-links .hero");
var aboutSection = document.getElementById("about");
var aboutLink = document.querySelector("#header .nav-links .about");
var portfolioSection = document.getElementById("portfolio");
var portfolioLink = document.querySelector("#header .nav-links .portfolio");
var experienceSection = document.getElementById("experience");
var experienceLink = document.querySelector("#header .nav-links .experience");
var testimonialsSection = document.getElementById("testimonials");
var testimonialsLink = document.querySelector(
  "#header .nav-links .testimonials",
);
var contactSection = document.getElementById("contact");
var contactLink = document.querySelector("#header .nav-links .contact");
var ThemeToggleButton = document.getElementById("theme-toggle-button");
var html = document.querySelector("html");
var portfolioFilterBtn = document.querySelectorAll(".portfolio-filter");
var portfolioItem = document.querySelectorAll(".portfolio-item");

var testimonialsCarousel = document.getElementById("testimonials-carousel");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var carouselIndicator = document.querySelectorAll(".carousel-indicator");
var testimonialCard = document.querySelectorAll(".testimonial-card");
var currentIndex = 0;
var cardWidth = testimonialCard[0].offsetLeft - testimonialCard[1].offsetLeft;
var settingsButton = document.getElementById("settings-toggle");
var SettingsSidebar = document.getElementById("settings-sidebar");
var closeSettingsBtn = document.getElementById("close-settings");
var sidebarWidth = SettingsSidebar.offsetWidth; //320
var fontsList = document.querySelectorAll(".font-option");
var body = document.querySelector("body");
var resetSidebarBtn = document.getElementById("reset-settings");
var scrollToTopBtn = document.getElementById("scroll-to-top");
//**********************Events******************************************************
var navLinks = [
  heroLink,
  aboutLink,
  testimonialsLink,
  experienceLink,
  portfolioLink,
  contactLink,
];
heroLink.classList.add("active");
window.addEventListener("scroll", function () {
  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].classList.remove("active");
  }

  if (window.scrollY >= contactSection.offsetTop - 100) {
    contactLink.classList.add("active");
  } else if (window.scrollY >= testimonialsSection.offsetTop - 100) {
    testimonialsLink.classList.add("active");
  } else if (window.scrollY >= experienceSection.offsetTop - 100) {
    experienceLink.classList.add("active");
  } else if (window.scrollY >= portfolioSection.offsetTop - 100) {
    portfolioLink.classList.add("active");
  } else if (window.scrollY >= aboutSection.offsetTop - 100) {
    aboutLink.classList.add("active");
  } else {
    heroLink.classList.add("active");
  }
});
ThemeToggleButton.addEventListener("click", function () {
  html.classList.toggle("dark");
});

for (var i = 0; i < portfolioFilterBtn.length; i++) {
  portfolioFilterBtn[i].addEventListener("click", function (e) {
    var btnClicked = e.currentTarget.dataset.filter;
    // active & inActive tab
    for (var k = 0; k < portfolioFilterBtn.length; k++) {
      portfolioFilterBtn[k].classList.remove("active-tab", "active");
      if (portfolioFilterBtn[k] == e.currentTarget) {
        portfolioFilterBtn[k].classList.remove("inactive-tab");
        portfolioFilterBtn[k].classList.add("active-tab", "active");
      } else {
        portfolioFilterBtn[k].classList.add("inactive-tab");
      }
    }
    // grid filters
    for (var j = 0; j < portfolioItem.length; j++) {
      var contentCategory = portfolioItem[j].dataset.category;
      if (btnClicked == contentCategory) {
        portfolioItem[j].classList.remove("hidden");
      } else if (btnClicked == "all") {
        portfolioItem[j].classList.remove("hidden");
      } else {
        portfolioItem[j].classList.add("hidden");
      }
    }
  });
}

nextBtn.addEventListener("click", function () {
  slideStep(1);
});
prevBtn.addEventListener("click", function () {
  slideStep(-1);
});

for (var i = 0; i < carouselIndicator.length; i++) {
  carouselIndicator[i].addEventListener("click", function (e) {
    currentIndex = Number(e.currentTarget.dataset.index);
    updateCarousel();
  });
}

settingsButton.addEventListener("click", function () {
  SettingsSidebar.style.transform = `translateX(-${sidebarWidth}px)`;
  settingsButton.style.transform = `translateX(-${sidebarWidth}px)`;
});
closeSettingsBtn.addEventListener("click", function () {
  SettingsSidebar.style.transform = `translateX(${sidebarWidth}px)`;
  settingsButton.style.transform = `translateX(${0}px)`;
});

for (var i = 0; i < fontsList.length; i++) {
  fontsList[i].addEventListener("click", function (e) {
    var fontName = e.currentTarget.dataset.font;
    body.classList.remove("font-tajawal");
    body.classList.remove("font-alexandria");
    body.classList.remove("font-cairo");
    for (var j = 0; j < fontsList.length; j++) {
      fontsList[j].classList.remove(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
      );
      fontsList[j].classList.add("border-slate-200", "dark:border-slate-700");
    }
    if (fontName == "alexandria") {
      body.classList.add("font-alexandria");
    } else if (fontName == "tajawal") {
      body.classList.add("font-tajawal");
    } else if (fontName == "cairo") {
      body.classList.add("font-cairo");
    }
    e.currentTarget.classList.add(
      "active",
      "border-primary",
      "bg-slate-50",
      "dark:bg-slate-800",
    );
    e.currentTarget.classList.remove(
      "border-slate-200",
      "dark:border-slate-700",
    );
  });
}

//!--------------------colors Grid-------------------------------------------------------------------
var colorsGrid = document.getElementById("theme-colors-grid");

var colors = [
  // 1
  {
    name: "Purple Blue",
    primary: "#6366f1",
    secondary: "#8b5cf6",
    accent: "#a855f7",
  },
  // 2
  {
    name: "Pink Orange",
    primary: "#ec4899",
    secondary: "#f97316",
    accent: "#fb923c",
  },
  // 3
  {
    name: "Green Emerald",
    primary: "#10b981",
    secondary: "#059669",
    accent: "#34d399",
  },
  // 4
  {
    name: "Blue Cyan",
    primary: "#3b82f6",
    secondary: "#06b6d4",
    accent: "#22d3ee",
  },
  // 5
  {
    name: "Red Rose",
    primary: "#ef4444",
    secondary: "#f43f5e",
    accent: "#fb7185",
  },
  // 6
  {
    name: "Amber Orange",
    primary: "#f59e0b",
    secondary: "#ea580c",
    accent: "#fbbf24",
  },
];
var buttonClasses = [
  "w-12",
  "h-12",
  "rounded-full",
  "cursor-pointer",
  "transition-transform",
  "hover:scale-110",
  "border-2",
  "border-slate-200",
  "dark:border-slate-700",
  "hover:border-primary",
  "shadow-sm",
];
var activeClasses = [
  "ring-2",
  "ring-primary",
  "ring-offset-2",
  "ring-offset-white",
  "dark:ring-offset-slate-900",
];

for (var i = 0; i < colors.length; i++) {
  var btn = document.createElement("button");
  for (var k = 0; k < buttonClasses.length; k++) {
    btn.classList.add(buttonClasses[k]);
  }

  btn.setAttribute("title", `${colors[i].name}`);
  btn.setAttribute("data-primary", `${colors[i].primary}`);
  btn.setAttribute("data-secondary", `${colors[i].secondary}`);
  btn.style.cssText = `
  background: linear-gradient(
    135deg,
    ${colors[i].primary},
  ${colors[i].secondary});`;
  colorsGrid.append(btn);
  if (i === 0) {
    for (var j = 0; j < activeClasses.length; j++) {
      btn.classList.add(activeClasses[j]);
    }
  }
}
var colorButtons = colorsGrid.querySelectorAll("button");

colorsGrid.addEventListener("click", function (e) {
  if (e.target.closest("button")) {
    var colorName = e.target.closest("button").getAttribute("title");
    for (var j = 0; j < colorButtons.length; j++) {
      for (var k = 0; k < activeClasses.length; k++) {
        colorButtons[j].classList.remove(activeClasses[k]);
      }
    }

    for (var k = 0; k < activeClasses.length; k++) {
      e.target.closest("button").classList.add(activeClasses[k]);
    }

    for (var i = 0; i < colors.length; i++) {
      if (colorName == colors[i].name) {
        document.documentElement.style.setProperty(
          "--color-primary",
          colors[i].primary,
        );
        document.documentElement.style.setProperty(
          "--color-secondary",
          colors[i].secondary,
        );
        document.documentElement.style.setProperty(
          "--color-accent",
          colors[i].accent,
        );
      }
    }
  }
});
//!---------------------------------------------------------------------------------------

resetSidebarBtn.addEventListener("click", function () {
  document.documentElement.style.setProperty(
    "--color-primary",
    colors[0].primary,
  );
  document.documentElement.style.setProperty(
    "--color-secondary",
    colors[0].secondary,
  );
  document.documentElement.style.setProperty(
    "--color-accent",
    colors[0].accent,
  );
  for (var j = 0; j < colorButtons.length; j++) {
    for (var k = 0; k < activeClasses.length; k++) {
      colorButtons[j].classList.remove(activeClasses[k]);
    }
  }

  for (var k = 0; k < activeClasses.length; k++) {
    colorButtons[0].classList.add(activeClasses[k]);
  }

  body.classList.remove("font-alexandria", "font-cairo");
  body.classList.add("font-tajawal");
  for (var j = 0; j < fontsList.length; j++) {
    fontsList[j].classList.remove(
      "active",
      "border-primary",
      "bg-slate-50",
      "dark:bg-slate-800",
    );

    fontsList[j].classList.add("border-slate-200", "dark:border-slate-700");
  }

  var defaultFontBtn = document.querySelector('[data-font="tajawal"]');

  defaultFontBtn.classList.add(
    "active",
    "border-primary",
    "bg-slate-50",
    "dark:bg-slate-800",
  );

  defaultFontBtn.classList.remove("border-slate-200", "dark:border-slate-700");

  SettingsSidebar.style.transform = `translateX(${sidebarWidth}px)`;
  settingsButton.style.transform = `translateX(0px)`;
});
window.addEventListener("scroll", function () {
  if (window.scrollY >= heroSection.offsetHeight - 440) {
    scrollToTopBtn.classList.remove("opacity-0", "invisible");
    scrollToTopBtn.classList.add("opacity-100", "visible");
  } else {
    scrollToTopBtn.classList.add("opacity-0", "invisible");
    scrollToTopBtn.classList.remove("opacity-100", "visible");
  }
});
scrollToTopBtn.addEventListener("click",function(){
window.scrollTo({
  top: 0,
  behavior: "smooth",
});

})
//**********************Functions******************************************************
function changeIndicator() {
  for (var i = 0; i < carouselIndicator.length; i++) {
    if (Number(carouselIndicator[i].dataset.index) == currentIndex) {
      carouselIndicator[i].classList.add("active", "bg-accent", "scale-125");
      carouselIndicator[i].classList.remove(
        "bg-slate-400",
        "dark:bg-slate-600",
      );
    } else {
      carouselIndicator[i].classList.remove("active", "bg-accent", "scale-125");
      carouselIndicator[i].classList.add("bg-slate-400", "dark:bg-slate-600");
    }
  }
}
function slideStep(step) {
  if (step == 1 && currentIndex < carouselIndicator.length - 1) {
    currentIndex += step;
  } else if (step == -1 && currentIndex > 0) {
    currentIndex += step;
  } else if (step == 1 && currentIndex == carouselIndicator.length - 1) {
    currentIndex = 0;
  } else if (step == -1 && currentIndex == 0) {
    currentIndex = carouselIndicator.length - 1;
  }
  updateCarousel();
}
function updateCarousel() {
  testimonialsCarousel.style.transform = `translateX(${currentIndex * cardWidth}px)`;
  changeIndicator();
}
