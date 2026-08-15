/* ============================================================
   Nothing here needs editing for day-to-day use.
   This just makes the mobile menu close after a tap, and
   highlights which section you're currently looking at.
   ============================================================ */

window.addEventListener("DOMContentLoaded", () => {
  // Close the mobile navbar menu automatically after clicking a link
  const navbarToggler = document.querySelector("#mainNav .navbar-toggler");
  const responsiveNavItems = document.querySelectorAll(
    "#navbarResponsive .nav-link"
  );

  responsiveNavItems.forEach((navItem) => {
    navItem.addEventListener("click", () => {
      const isCollapsed = navbarToggler.getAttribute("aria-expanded") === "true";
      if (isCollapsed) {
        navbarToggler.click();
      }
    });
  });

  // Highlight the nav link for whichever section is currently on screen
  new bootstrap.ScrollSpy(document.body, {
    target: "#navbarResponsive",
    rootMargin: "0px 0px -40%",
  });
});
