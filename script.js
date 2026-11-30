// INSTAGRAM: isi nama akun tanpa tanda @, misalnya var IG="namaakun";
var IG = "tiarabakerymadiun?dmpr=NDU4MTg1cmU4YXkw";
if (IG)
  document.querySelectorAll('a[href="https://www.instagram.com/"]').forEach(function (a) {
    a.href += IG;
  });
// NOMOR WHATSAPP: ganti dengan nomor asli (awali 62)
var WA = "62895809448100";
// FOTO: untuk memakai foto sendiri, ganti alamat di bawah, misalnya nastar:"foto/nastar.jpg"
var F = "https://commons.wikimedia.org/wiki/Special:FilePath/";
var FOTO = {
  nastar: "gambar/nastar.jpg",
  choco: "gambar/choco.jpg",
  kastengel: "gambar/kastangel.jpg",
  salju: "gambar/salju.jpg",
  kacang: "gambar/kacang.jpg",
  sagu: "gambar/sagu.jpg",
};
function foto(box, key, alt) {
  var i = new Image();
  i.alt = alt;
  i.onerror = function () {
    i.remove();
  };
  i.src = FOTO[key];
  box.appendChild(i);
}
document.querySelectorAll("[data-photo]").forEach(function (b) {
  foto(b, b.dataset.photo, b.querySelector("span").textContent);
});

// Navigasi mobile & efek scroll navbar
var nav = document.querySelector("nav");
var navToggle = document.querySelector(".nav-toggle");
if (nav && navToggle) {
  function closeNav() {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.querySelectorAll("ul a").forEach(function (link) {
    link.addEventListener("click", closeNav);
  });
  document.addEventListener("click", function (e) {
    if (nav.classList.contains("is-open") && !nav.contains(e.target)) closeNav();
  });
  window.addEventListener(
    "scroll",
    function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 12);
    },
    { passive: true },
  );
}

var $ = function (id) {
    return document.getElementById(id);
  },
  m = $("m");
document.querySelectorAll("[data-item]").forEach(function (c) {
  function buka() {
    var d = c.dataset;
    $("mt").textContent = d.item;
    $("md").textContent = d.desc;
    $("mp").textContent = d.price + " per toples";
    $("mq").value = 1;
    $("mi").innerHTML = c.querySelector(".photo").innerHTML;
    m.showModal();
    m.scrollTop = 0;
  }
  c.querySelector(".more").addEventListener("click", buka);
  var p = c.querySelector(".photo");
  p.style.cursor = "pointer";
  p.addEventListener("click", buka);
});
m.querySelector(".close").addEventListener("click", function () {
  m.close();
});
m.addEventListener("click", function (e) {
  if (e.target === m) m.close();
});
$("mo").addEventListener("click", function () {
  if (!$("mq").reportValidity()) return;
  $("p").value = $("mt").textContent;
  $("q").value = $("mq").value || 1;
  m.close();
  $("order").scrollIntoView();
  $("n").focus({ preventScroll: true });
});
var paket = [].slice.call(document.querySelectorAll(".card.pkg"));
function sorot(k) {
  paket.forEach(function (c) {
    var on = c === k,
      b = c.querySelector(".btn");
    c.classList.toggle("hot", on);
    b.classList.toggle("alt", !on);
  });
}
paket.forEach(function (c) {
  c.addEventListener("click", function () {
    sorot(c);
    document.getElementById("p").value = c.querySelector("[data-pkg]").dataset.pkg;
  });
});
document.getElementById("p").addEventListener("change", function () {
  var v = this.value;
  paket.forEach(function (c) {
    if (c.querySelector("[data-pkg]").dataset.pkg === v) sorot(c);
  });
});
document.querySelectorAll("[data-pkg]").forEach(function (a) {
  a.addEventListener("click", function () {
    document.getElementById("p").value = a.dataset.pkg;
  });
});
document.getElementById("f").addEventListener("submit", function (e) {
  e.preventDefault();
  var t =
    "Halo Tiara Bakery, perkenalkan saya " +
    document.getElementById("n").value +
    ". Saya ingin memesan *" +
    document.getElementById("p").value +
    "* sebanyak " +
    document.getElementById("q").value +
    ". Catatan: " +
    (document.getElementById("c").value || "-");
  window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(t), "_blank");
});
