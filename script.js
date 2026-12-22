(function () {
  var TITLE = "My Portfolio";
  var TAGLINE = "";
  var ABOUT = "I've been making websites for about 2 years now and am experienced in the following coding languages:";
  var SKILLS = ["HTML", "CSS", "JavaScript", "Python"];
  var EMAIL = "pastel.bunni94@gmail.com";
  var PROFILE = "image_2026-12-22_123010232.png";
  var SHAPE = "gravestone";
  var NAME = "^this is my favourite wrestler^";
  var NAME_SUB = "";

  var SITES = [
    { name: "My Portfolio", desc: "this is where you are right now :3", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/", code: "https://github.com/pastel-bunni/pastel-bunni.github.io", img: "c8c12196ab55ce33d6216f248608ee68.jpg" },
    { name: "Gothic Band Website", type: "music", desc: "Gothic Band template site with tour dates, discography and merch sections.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/gothicbanddemo1/", code: "https://github.com/pastel-bunni/gothicbanddemo1", img: "gothicredlace.jpg" },
    { name: "Indie Band Website", type: "music", desc: "Indie band template site with tour dates, discography and merch sections.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/indiebanddemo1/", code: "https://github.com/pastel-bunni/indiebanddemo1", img: "indiesitewool.jpg" },
    { name: "Placeholder Place Website", type: "place", desc: "A website for a fictional coastal town village with a lighthouse, harbour and clifftop path, showing visitors what to do, where to eat and stay, and what's on.", tags: ["HTML", "CSS", "JavaScript"], url:"https://pastel-bunni.github.io/touristtowndemo1/", code: "https://github.com/pastel-bunni/touristtowndemo1", img: "wataa.jpg" },
    { name: "Plaiceholder Cruises", type: "business", desc: "A fictional cruise line template site for browsing trips and destinations.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/traveldemo1/", code: "https://github.com/pastel-bunni/traveldemo1", img: "travel1.jpg" },
    { name: "Festival Website", type: "event", desc: "Fictional woodland rave site with lineup, set times, tickets and visitor info.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/festivaldemo1/", code: "https://github.com/pastel-bunni/festivaldemo1", img: "music.jpg" },
    { name: "Plaice Holder Website", type: "business", desc: "A website for a harbourside seafood restaurant that cooks over fire, with a menu, gallery and table booking page.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/restaurantdemo1/", code: "https://github.com/pastel-bunni/restaurantdemo1", img: "restaurant1.jpg" },
    { name: "Spin the wheel Website", type: "fun", desc: "spin the wheel and hope to win ig, self explanatory", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/shittyspinwheel3/", code: "https://github.com/pastel-bunni/shittyspinwheel3", img: "lets-go-gambling.gif" }
//    { name: "Magazine website", type: "business", desc: "Fictional gothic magazine site with a dark theme, embedded media and a layout designed to feel like a real publication.", tags: ["HTML","CSS", "JavaScript", "Python"], url: "https://pastel-bunni.github.io/mediaproject-website-backup/", code: "https://github.com/pastel-bunni/mediaproject-website-backup", img: "image_2026-12-19_212029542.png" }
//    { name: "Theo gay", type: "fun", desc: "made for shits and giggles ig", tags: ["HTML", "CSS"], url: "https://pastel-bunni.github.io/theososogay/", code: "https://github.com/pastel-bunni/theososogay", img: "images.png" }
  ];

  function $(id) { return document.getElementById(id); }
  function esc(s) { var d = document.createElement("div"); d.textContent = String(s); return d.innerHTML.replace(/"/g, "\u0026quot;"); }

  $("title").textContent = TITLE;
  $("tagline").textContent = TAGLINE;
  if (NAME) {
    $("pfpName").textContent = NAME;
    if (NAME_SUB) { $("pfpSub").textContent = NAME_SUB; $("pfpSub").hidden = false; }
    $("pfpBox").hidden = false;
  }
  var qs = (location.search.match(/[?&]shape=([a-z]+)/) || [])[1];
  if (qs) SHAPE = qs;
  function shapePath(name) {
    if (name === "gravestone") return "M0,1L0,.375A.5,.375 0 0 1 1,.375L1,1Z";
    var pts = [], N = 200, i, t, r, x, y, minX = 9, maxX = -9, minY = 9, maxY = -9, k, w, h;
    for (i = 0; i < N; i++) {
      t = i / N * Math.PI * 2;
      if (name === "heart") {
        x = 16 * Math.pow(Math.sin(t), 3);
        y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      } else {
        if (name === "flower") r = .43 + .07 * Math.cos(8 * t);
        else if (name === "blob") r = .42 + .04 * Math.cos(3 * t + 1) + .03 * Math.cos(5 * t + 2) + .02 * Math.cos(2 * t);
        else if (name === "star") { k = (t / (Math.PI * 2) * 10) % 2; r = .5 - .25 * (k < 1 ? k : 2 - k); }
        else if (name === "squircle") r = .5 / Math.pow(Math.pow(Math.abs(Math.cos(t)), 4) + Math.pow(Math.abs(Math.sin(t)), 4), .25);
        else r = .5;
        x = r * Math.sin(t); y = -r * Math.cos(t);
      }
      pts.push([x, y]);
      minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    }
    w = maxX - minX; h = maxY - minY; k = 1 / Math.max(w, h);
    return "M" + pts.map(function (p) {
      return ((p[0] - minX) * k + (1 - w * k) / 2).toFixed(4) + "," + ((p[1] - minY) * k + (1 - h * k) / 2).toFixed(4);
    }).join("L") + "Z";
  }
  if (PROFILE) {
    var im = new Image();
    im.alt = "Profile picture";
    im.onload = function () {
      document.body.insertAdjacentHTML("beforeend", '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><clipPath id="avatarClip" clipPathUnits="objectBoundingBox"><path d="' + shapePath(SHAPE) + '"/></clipPath></svg>');
      $("avatar").style.aspectRatio = SHAPE === "gravestone" ? "3 / 4" : "1";
      $("avatar").innerHTML = '<div class="frame"></div>';
      $("avatar").firstChild.appendChild(im);
      $("avatar").hidden = false;
    };
    im.src = PROFILE;
  }
  $("aboutText").textContent = ABOUT;
  $("skills").innerHTML = SKILLS.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("");
  var SOCIALS = [
    { name: "GitHub", url: "https://github.com/pastel-bunni" },
    { name: "Instagram", url: "https://instagram.com/backalleybodydump" },
    { name: "Discord", url: "https://discordapp.com/users/1000383513691951204" },
  ];
  $("socials").innerHTML = SOCIALS.map(function (s) {
    return '<a class="pill social" href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a>';
  }).join("");
  $("copy").textContent = "\u00A9 2026 Pastel";
  if (EMAIL) {
    $("contact").hidden = false;
    $("mail").href = "mailto:" + EMAIL;
    $("mail").textContent = EMAIL;
  }

  $("grid").innerHTML = SITES.map(function (s, i) {
    var shot = s.img ? '<img src="' + esc(s.img) + '" alt="' + esc(s.name) + ' screenshot">' : esc(s.name);
    var live = s.url ? '<a class="pill" href="' + esc(s.url) + '" target="_blank" rel="noopener">Visit site</a>' : '<span class="soon">Link coming soon</span>';
    var code = s.code ? '<a class="pill" href="' + esc(s.code) + '" target="_blank" rel="noopener">View code</a>' : '';
    return '<article data-type="' + (s.type || "") + '" class="proj glass" id="proj' + i + '"><div class="shot">' + shot + '</div><h3>' + esc(s.name) + '</h3><p>' + esc(s.desc) + '</p>' +
      '<div class="tags">' + s.tags.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + '</div><div class="links">' + live + code + '</div></article>';
  }).join("");

  var buttons = document.querySelectorAll("[data-filter]");
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var want = button.dataset.filter;
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", b === button); });
      document.querySelectorAll(".proj").forEach(function (card) {
        card.hidden = want !== "all" && card.dataset.type !== want;
        card.classList.remove("show");
        void card.offsetWidth;
        card.classList.add("show");
      });
    });
  });
})();
