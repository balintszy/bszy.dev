document.documentElement.classList.add("js");
/* Gewählten Hell-/Dunkelmodus vor dem ersten Zeichnen setzen (nur lokal gespeichert) */
try {
  var t = localStorage.getItem("bszy-theme");
  if (t === "light" || t === "dark") document.documentElement.setAttribute("data-theme", t);
} catch (e) {}
