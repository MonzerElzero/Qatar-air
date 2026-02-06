let links = document.querySelectorAll(".nav-link");

links.forEach((link) => {
  link.onclick = () => {
    links.forEach((l) => {
      l.classList.remove("active");
    });
    link.classList.add("active");
  };
});
