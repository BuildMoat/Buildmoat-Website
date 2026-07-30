/**
 * Scrolls to the demo form section.
 * If the section exists on the current page (home), smooth-scrolls to it.
 * Otherwise navigates to /#demo-form.
 */
export function scrollToDemo() {
  const el = document.getElementById("demo-form");
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  } else {
    window.location.href = "/#demo-form";
  }
}
