document.addEventListener("DOMContentLoaded", () => {
  // 0. Hero Banner Carousel (4s auto-scroll)
  const heroCarouselEl = document.getElementById("heroCarousel");
  if (heroCarouselEl && typeof bootstrap !== "undefined" && bootstrap.Carousel) {
    new bootstrap.Carousel(heroCarouselEl, {
      interval: 4000,
      ride: "carousel",
      pause: "hover",
    });
  }

  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const headerNav = document.getElementById("headerNav");
  const headerSection = document.querySelector(".header-section");

  function closeMobileMenu() {
    if (!headerNav || !menuToggle) return;
    headerNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    headerNav.querySelectorAll(".header-dropdown.is-open").forEach((item) => {
      item.classList.remove("is-open");
    });
  }

  if (menuToggle && headerNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = headerNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      if (!isOpen) {
        closeMobileMenu();
      }
    });

    // Set to true to enable the mobile Projects dropdown submenu
    const enableMobileDropdown = false;

    if (enableMobileDropdown) {
      headerNav.querySelectorAll(".header-dropdown > a").forEach((toggleLink) => {
        toggleLink.addEventListener("click", (e) => {
          if (window.innerWidth <= 991) {
            e.preventDefault();
            const parentDropdown = toggleLink.parentElement;
            const wasOpen = parentDropdown.classList.contains("is-open");
            headerNav
              .querySelectorAll(".header-dropdown.is-open")
              .forEach((item) => {
                item.classList.remove("is-open");
              });
            if (!wasOpen) {
              parentDropdown.classList.add("is-open");
            }
          }
        });
      });
    }

    headerNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (
          enableMobileDropdown &&
          link.parentElement.classList.contains("header-dropdown") &&
          window.innerWidth <= 991
        ) {
          return;
        }
        closeMobileMenu();
      });
    });

    document.addEventListener("click", (e) => {
      if (
        headerNav.classList.contains("is-open") &&
        headerSection &&
        !headerSection.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });

    window.addEventListener(
      "scroll",
      () => {
        if (headerNav.classList.contains("is-open")) {
          closeMobileMenu();
        }
      },
      { passive: true },
    );
  }

  // 2. Verticals Carousel (1 item at a time, responsive visible count)
  const verticalsItems = [
    {
      img: "images/residential.webp",
      title: "Residential",
      text: "Homes, apartments and residential communities.",
    },
    {
      img: "images/commercial.webp",
      title: "Commercial",
      text: "Offices, business centres and commercial developments.",
    },
    {
      img: "images/industrial.webp",
      title: "Industrial",
      text: "Manufacturing facilities and industrial structures.",
    },
    {
      img: "images/institutional.webp",
      title: "Institutional",
      text: "Educational institutions, campuses and specialised facilities.",
    },
    {
      img: "images/government.webp",
      title: "Government",
      text: "Government buildings and public-sector developments.",
    },
    {
      img: "images/public-infrastructure.webp",
      title: "Public Infrastructure",
      text: "Civil infrastructure and essential public facilities.",
    },
    {
      img: "images/sustainable-buildings.webp",
      title: "Sustainable Buildings",
      text: "Resource-efficient and environmentally conscious developments.",
    },
  ];

  let verticalsIndex = 0;
  const verticalsTrack = document.getElementById("verticalsTrack");
  const verticalsCounter = document.getElementById("verticalsCounter");
  const verticalsPrev = document.getElementById("verticalsPrev");
  const verticalsNext = document.getElementById("verticalsNext");

  function getVerticalsPerView() {
    if (window.innerWidth <= 575) return 1;
    if (window.innerWidth <= 991) return 2;
    if (window.innerWidth <= 1200) return 3;
    return 4;
  }

  function renderVerticals(startIndex) {
    if (!verticalsTrack || !verticalsCounter) return;
    const perView = getVerticalsPerView();
    const visible = [];
    for (let i = 0; i < perView; i++) {
      visible.push(verticalsItems[(startIndex + i) % verticalsItems.length]);
    }
    verticalsTrack.innerHTML = visible
      .map(
        (item) => `
        <div class="col-lg-3 col-md-6 col-sm-6">
          <article>
            <div class="vertical-card-thumb">
              <img src="${item.img}" alt="${item.title}" />
            </div>
            <div>
              <h3>${item.title}</h3>
              <p>${item.text}</p>
            </div>
          </article>
        </div>`,
      )
      .join("");
    verticalsCounter.innerHTML = `<u>0${startIndex + 1}</u>/0${verticalsItems.length}`;
  }

  if (verticalsPrev && verticalsNext) {
    verticalsPrev.addEventListener("click", () => {
      verticalsIndex =
        (verticalsIndex - 1 + verticalsItems.length) % verticalsItems.length;
      renderVerticals(verticalsIndex);
    });
    verticalsNext.addEventListener("click", () => {
      verticalsIndex = (verticalsIndex + 1) % verticalsItems.length;
      renderVerticals(verticalsIndex);
    });
    window.addEventListener("resize", () => renderVerticals(verticalsIndex));
    renderVerticals(verticalsIndex);
  }

  // 3. The Ten Dimensions Carousel (5 pairs = 10 dimensions)
  const dimensionSlides = [
    [
      {
        num: "1D",
        badgeClass: "dimension-badge-1",
        img: "images/engineering-expertise.webp",
        title: "Environment, Health & Safety",
        desc: "Ensuring a safe, hygenic, organised & hazard-free environment through SOPs, continuous monitoring and improvement.",
      },
      {
        num: "2D",
        badgeClass: "dimension-badge-2",
        img: "images/domain-intelligence.webp",
        title: "People-Centric Approach",
        desc: "People-First approach across stakeholders/projects, fostering mutual respect, trust, transparency, & empowerment.",
      },
    ],
    [
      {
        num: "3D",
        badgeClass: "dimension-badge-3",
        img: "images/engineering-precision.webp",
        title: "Project Management Approach",
        desc: "Project Management frame work 5 process groups & 10 knowledge areas.",
      },
      {
        num: "4D",
        badgeClass: "dimension-badge-4",
        img: "images/systematic-processes.webp",
        title: "Process & Technology Driven Approach",
        desc: "ERP enabled processes to enhance efficiency, ensure transparency, & deliver projects on time.",
      },
    ],
    [
      {
        num: "5D",
        badgeClass: "dimension-badge-5",
        img: "images/technology-integration.webp",
        title: "Do Right First Time",
        desc: "Eliminate scope for errors through quality control processes, & accuracy in every step.",
      },
      {
        num: "6D",
        badgeClass: "dimension-badge-6",
        img: "images/advanced-methodologies.webp",
        title: "Value for Money",
        desc: "Maximising value through intelligent design, processes & management of resources.",
      },
    ],
    [
      {
        num: "7D",
        badgeClass: "dimension-badge-7",
        img: "images/industry-standards.webp",
        title: "Sustainability",
        desc: "Integrating environmental responsibility, resource conservation & sustainable construction practices.",
      },
      {
        num: "8D",
        badgeClass: "dimension-badge-8",
        img: "images/compliance-governance.webp",
        title: "Lifecycle Cost & Facility Management",
        desc: "Efficient operations & maintenance, optimal asset performance to enhance comfort, extend asset life & preserve long-term value.",
      },
    ],
    [
      {
        num: "9D",
        badgeClass: "dimension-badge-9",
        img: "images/professional-management.webp",
        title: "Lean & Productivity Management",
        desc: "Optimising resources & streamlining construction processes to enhance productivity, reduce costs and maximise project value.",
      },
      {
        num: "10D",
        badgeClass: "dimension-badge-10",
        img: "images/quality-assurance.webp",
        title: "Industrialised & Smart Construction",
        desc: "Embracing pre-fabrication, modular construction, automation & advanced technologies to enhance speed, quality, & productivity.",
      },
    ],
  ];

  let dimensionsIndex = 0;
  const dimensionItems = dimensionSlides.flat();
  const dimensionsTrack = document.getElementById("dimensionsTrack");
  const dimensionsCounter = document.getElementById("dimensionsCounter");
  const dimensionsPrev = document.getElementById("dimensionsPrev");
  const dimensionsNext = document.getElementById("dimensionsNext");

  function isSingleDimensionView() {
    return true;
  }

  function getDimensionsTotal() {
    return isSingleDimensionView()
      ? dimensionItems.length
      : dimensionSlides.length;
  }

  function renderDimensions(index) {
    if (!dimensionsTrack || !dimensionsCounter) return;
    const single = isSingleDimensionView();
    const total = getDimensionsTotal();
    const safeIndex = ((index % total) + total) % total;
    dimensionsIndex = safeIndex;
    const items = single
      ? [dimensionItems[safeIndex]]
      : dimensionSlides[safeIndex];
    const colClass = single ? "col-12" : "col-sm-6";
    const numStr =
      safeIndex + 1 < 10 ? `0${safeIndex + 1}` : `${safeIndex + 1}`;
    const totalStr = total < 10 ? `0${total}` : `${total}`;

    dimensionsTrack.innerHTML = items
      .map(
        (item) => `
        <div class="${colClass}">
          <div class="dimension-card">
            <div class="dimension-body">
              <img src="${item.img}" alt="${item.title}" />
              <div>
                <span class="dimension-badge ${item.badgeClass}">${item.num}</span>
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
              </div>
            </div>
          </div>
        </div>`,
      )
      .join("");
    dimensionsCounter.innerHTML = `<u>${numStr}</u>/${totalStr}`;
  }

  if (dimensionsPrev && dimensionsNext) {
    dimensionsPrev.addEventListener("click", () => {
      const total = getDimensionsTotal();
      dimensionsIndex = (dimensionsIndex - 1 + total) % total;
      renderDimensions(dimensionsIndex);
    });
    dimensionsNext.addEventListener("click", () => {
      const total = getDimensionsTotal();
      dimensionsIndex = (dimensionsIndex + 1) % total;
      renderDimensions(dimensionsIndex);
    });
    window.addEventListener("resize", () => renderDimensions(dimensionsIndex));
    renderDimensions(dimensionsIndex);
  }

  // 4. Success Stories Carousel
  const stories = [
    {
      img: "images/success-stories.webp",
      text: "Delivering an iconic waterfront cultural pavilion with complex free-form shell geometry, post-tensioned spans, and architectural exposed concrete—completed ahead of schedule with zero safety incidents.",
    },
    {
      img: "images/success-stories.webp",
      text: "Constructing a 28-story Grade-A corporate headquarters featuring high-performance curtain walling, seismic damping systems, and LEED Platinum sustainability certification.",
    },
    {
      img: "images/success-stories.webp",
      text: "Executing a 450,000 sq. ft. automated manufacturing and logistics hub with super-flat industrial flooring and long-span structural steel trusses in record turnaround time.",
    },
    {
      img: "images/success-stories.webp",
      text: "Delivering high-rise residential towers with precision post-tensioned slabs, integrated green podiums, and ahead-of-schedule handover.",
    },
    {
      img: "images/success-stories.webp",
      text: "Building multi-disciplinary educational and civic campuses engineered for long-term durability, acoustic comfort, and energy efficiency.",
    },
  ];

  let storyIndex = 0;
  const storyImage = document.getElementById("storyImage");
  const storyText = document.getElementById("storyText");
  const storiesCounter = document.getElementById("storiesCounter");
  const storiesPrev = document.getElementById("storiesPrev");
  const storiesNext = document.getElementById("storiesNext");

  function renderStory(index) {
    if (!storyImage || !storyText || !storiesCounter) return;
    storyImage.src = stories[index].img;
    storyText.textContent = stories[index].text;
    storiesCounter.innerHTML = `<u>0${index + 1}</u>/0${stories.length}`;
  }

  if (storiesPrev && storiesNext) {
    storiesPrev.addEventListener("click", () => {
      storyIndex = (storyIndex - 1 + stories.length) % stories.length;
      renderStory(storyIndex);
    });
    storiesNext.addEventListener("click", () => {
      storyIndex = (storyIndex + 1) % stories.length;
      renderStory(storyIndex);
    });
  }

  // 5. Testimonials Carousel
  const testimonials = [
    "Tendi Infra Pvt. Ltd. demonstrated exceptional technical depth and schedule discipline throughout our commercial tower build. Their proactive engineering solutions saved both time and structural cost without compromising quality.",
    "Working with Tendi Infra Pvt. Ltd. on our institutional campus was seamless. Their transparent reporting, safety culture, and exposed concrete craftsmanship exceeded every expectation.",
    "From statutory approvals to final turnkey handover, TenDi delivered our industrial facility on budget and ahead of our production launch timeline.",
  ];

  let testimonialIndex = 0;
  const testimonialQuote = document.getElementById("testimonialQuote");
  const testimonialsPrev = document.getElementById("testimonialsPrev");
  const testimonialsNext = document.getElementById("testimonialsNext");

  if (testimonialsPrev && testimonialsNext && testimonialQuote) {
    testimonialsPrev.addEventListener("click", () => {
      testimonialIndex =
        (testimonialIndex - 1 + testimonials.length) % testimonials.length;
      testimonialQuote.textContent = testimonials[testimonialIndex];
    });
    testimonialsNext.addEventListener("click", () => {
      testimonialIndex = (testimonialIndex + 1) % testimonials.length;
      testimonialQuote.textContent = testimonials[testimonialIndex];
    });
  }

  // 6. Clients Auto-Scroll Carousel (active when > 4 items)
  const clientsTrack = document.getElementById("clientsTrack");

  if (clientsTrack) {
    const clientItems = Array.from(clientsTrack.children).map(
      (el) => el.outerHTML,
    );
    let clientsIndex = 0;

    function getClientsPerView() {
      if (window.innerWidth <= 480) return 1;
      if (window.innerWidth <= 767) return 2;
      if (window.innerWidth <= 991) return 3;
      return 4;
    }

    function renderClients() {
      const perView = Math.min(getClientsPerView(), clientItems.length);
      const visible = [];
      for (let i = 0; i < perView; i++) {
        visible.push(clientItems[(clientsIndex + i) % clientItems.length]);
      }
      clientsTrack.innerHTML = visible.join("");
    }

    if (clientItems.length > 4) {
      renderClients();
      setInterval(() => {
        clientsIndex = (clientsIndex + 1) % clientItems.length;
        renderClients();
      }, 2500);
      window.addEventListener("resize", renderClients);
    } else {
      window.addEventListener("resize", renderClients);
      renderClients();
    }
  }
});

// AOS (Animate On Scroll) Initialization
(function () {
  const animations = [
    "fade-up",
    "fade-right",
    "zoom-in",
    "slide-up",
    "flip-up",
    "fade-left",
    "zoom-in-up",
  ];
  const sections = document.querySelectorAll(
    "main > section:not(.hero-banner):not(.inner-banner):not(.advantage-section)",
  );
  sections.forEach((sec, index) => {
    if (!sec.hasAttribute("data-aos")) {
      sec.setAttribute("data-aos", animations[index % animations.length]);
    }
  });

  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      once: false,
      mirror: true,
      offset: 80,
    });
    window.addEventListener("load", () => AOS.refresh());
  }
})();

// Contact Us Form -> Google Sheets Submission
(function () {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("contactFormStatus");
  if (!form) return;

  const WEB_APP_URL =
    "https://script.google.com/macros/s/AKfycbxItk4iRfYBdtDyfUv_eqAp3rbrfKL14MKUrpx2-7xw9pxG7iZe9veG5t9aZ3JywtdF2g/exec";

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const turnstileInput = form.querySelector(
      'input[name="cf-turnstile-response"]',
    );
    if (turnstileInput && !turnstileInput.value) {
      if (statusEl)
        statusEl.textContent = "Please complete the CAPTCHA verification.";
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    if (statusEl) statusEl.textContent = "Submitting...";

    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      mobile: form.mobile.value.trim(),
      projectType: form.projectType.value.trim(),
      message: form.querySelector("textarea")?.value.trim() || "",
    };

    try {
      await fetch(WEB_APP_URL, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(payload),
      });
      form.reset();
      if (typeof turnstile !== "undefined") turnstile.reset();
      if (statusEl)
        statusEl.textContent = "Thank you! Your message has been submitted.";
    } catch (err) {
      if (statusEl)
        statusEl.textContent = "Something went wrong. Please try again.";
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
})();

// Location Card -> Google Map Switcher (Contact Us & Locations pages)
(function () {
  const mapFrame = document.getElementById("locationMapFrame");
  const mapWrap = mapFrame ? mapFrame.closest(".contact-map-wrap") : null;
  const cards = document.querySelectorAll(
    ".contact-location-card[data-map], .location-office-card[data-map]",
  );
  if (!mapFrame || !mapWrap || !cards.length) return;

  const container = mapWrap.parentElement;

  function placeMapForViewport(activeCard) {
    if (window.innerWidth <= 767 && activeCard) {
      const col = activeCard.closest('[class*="col-"]');
      if (col) {
        col.after(mapWrap);
        return;
      }
    }
    if (container) container.appendChild(mapWrap);
  }

  const initialActive = document.querySelector(
    ".contact-location-card.is-active, .location-office-card.is-active",
  );
  placeMapForViewport(initialActive);

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const mapUrl = card.getAttribute("data-map");
      if (!mapUrl) return;
      cards.forEach((c) => c.classList.remove("is-active"));
      card.classList.add("is-active");
      mapFrame.src = mapUrl;
      placeMapForViewport(card);
    });
  });

  window.addEventListener("resize", () => {
    const currentActive = document.querySelector(
      ".contact-location-card.is-active, .location-office-card.is-active",
    );
    placeMapForViewport(currentActive);
  });
})();
