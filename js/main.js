// Hollow Pine · small enhancements on top of Bootstrap

document.addEventListener("DOMContentLoaded", () => {
  // Current year in the footer
  document.getElementById("year").textContent = new Date().getFullYear();

  // Navbar shadow after scrolling
  const nav = document.getElementById("mainNav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Close the mobile menu after a link is tapped
  const menu = document.getElementById("navMenu");
  menu.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    })
  );

  // Count-up numbers, started when they scroll into view
  const counters = document.querySelectorAll("[data-count]");
  const animate = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString("en-US") + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => io.observe(c));
  } else {
    counters.forEach(animate);
  }

  // Gallery lightbox: copy the clicked photo into the modal
  const lightbox = document.getElementById("lightbox");
  lightbox.addEventListener("show.bs.modal", (event) => {
    const trigger = event.relatedTarget;
    const img = document.getElementById("lightboxImg");
    img.src = trigger.dataset.full;
    img.alt = trigger.querySelector("img").alt;
    document.getElementById("lightboxCaption").textContent = trigger.dataset.caption;
  });

  // Video: load the YouTube embed only when the visitor presses play
  const facade = document.querySelector(".video-facade");
  let started = false;
  const playVideo = () => {
    if (started) return;
    started = true;
    const id = facade.dataset.ytId;
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
    iframe.title = "Video about the Apuseni Mountains";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    facade.replaceChildren(iframe);
    facade.removeAttribute("role");
    facade.removeAttribute("tabindex");
  };
  facade.addEventListener("click", playVideo);
  facade.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      playVideo();
    }
  });
});
