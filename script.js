(function () {
  var TITLE = "My Portfolio";
  var TAGLINE = "";
  var ABOUT = "I've been making websites for about 2 years now and am experienced in the following coding languages:";
  var SKILLS = ["HTML", "CSS", "JavaScript", "Python"];
  var EMAIL = "pastel.bunni94@gmail.com";
  var PROFILE = "06+ATL+Promos-491 (1)(1)(1).png";
  var SHAPE = "gravestone";
  var NAME = "^this is my favourite wrestler^";
  var NAME_SUB = "";

  var SITES = [
    { name: "My Portfolio", desc: "this is where you are right now :3", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/", code: "https://github.com/pastel-bunni/pastel-bunni.github.io", img: "gothicredgy.jpg" },
    { name: "Gothic Band Website", type: "music", desc: "A blood-red, blackletter site for a fictional gothic band, with tour dates, music, band profiles and a mailing list.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/musicdemo1/", code: "https://github.com/pastel-bunni/musicdemo1", img: "gothicredlace.jpg" },
    { name: "Indie Band Website", type: "music", desc: "A cosy, crochet-textured site for a fictional indie band, with tour dates, music, band profiles and a mailing list.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/musicdemo2/", code: "https://github.com/pastel-bunni/musicdemo2", img: "indiesitewool.jpg" },
    { name: "Placeholder Place Website", type: "place", desc: "A website for a fictional coastal town with a lighthouse, harbour and clifftop path, showing visitors what to do, where to eat and stay, and what's on.", tags: ["HTML", "CSS", "JavaScript"], url:"https://pastel-bunni.github.io/placedemo1", code: "https://github.com/pastel-bunni/placedemo1", img: "wataa.jpg" },
    { name: "Placeholder Castle", type: "place", desc: "A website for a fictional seven-hundred-year-old haunted castle, with a room-by-room guide, ghost tours and visitor info.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/placedemo2/", code: "https://github.com/pastel-bunni/placedemo2", img: "castle4.jpg" },
    { name: "Plaiceholder Cruises", type: "business", desc: "A fictional cruise line template site for browsing trips and destinations.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/businessdemo1/", code: "https://github.com/pastel-bunni/businessdemo1", img: "travel1.jpg" },
    { name: "The Plaice Holder", type: "business", desc: "A fictional harbourside seafood restaurant with a menu, gallery and table booking page.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/businessdemo2/", code: "https://github.com/pastel-bunni/businessdemo2", img: "restaurant1.jpg" },
    { name: "Generic Records", type: "business", desc: "A website for a fictional record shop, with records you can listen to, in-store gigs and visitor info.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/businessdemo3/", code: "https://github.com/pastel-bunni/businessdemo3", img: "records.jpg" },
    { name: "Bunbun Bakery", type: "business", desc: "A pastel pink, quilted website for a fictional bakery, with floating hearts, a treat box that totals your order and visitor info.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/businessdemo4/", code: "https://github.com/pastel-bunni/businessdemo4", img: "bakery.jpg" },
    { name: "Festival Website", type: "event", desc: "Fictional woodland rave site with lineup, set times, tickets and visitor info.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/eventdemo1/", code: "https://github.com/pastel-bunni/eventdemo1", img: "music.jpg" },
    { name: "Car Meet Website", type: "event", desc: "A website for a fictional car meet, with a countdown, event schedule, visitor info and a show space booking form.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/eventdemo2/", code: "https://github.com/pastel-bunni/eventdemo2", img: "sub.jpg" },
    { name: "Market Website", type: "event", desc: "A website for a fictional night market held on the first Friday of every month, with a stall guide and visitor info.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/eventdemo3/", code: "https://github.com/pastel-bunni/eventdemo3", img: "market.jpg" },
    { name: "Wedding RSVP", type: "event", desc: "A wedding invite website for a fictional couple, Steve1 and Steve2, where guests can RSVP.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/eventdemo4/", code: "https://github.com/pastel-bunni/eventdemo4", img: "wedding.jpg" },
//    { name: "Pixel Con", type: "event", desc: "A website for a fictional comic con, with everything visitors need to plan their day.", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/eventdemo5/", code: "https://github.com/pastel-bunni/eventdemo5", img: "comic.jpg" },
    { name: "Strawberry Blahaj Links", type: "fun", desc: "All my streaming links in one place. Come hang out :3", tags: ["HTML", "CSS"], url: "https://strawberryblahaj.xyz", code: "https://github.com/pastel-bunni/notlinktree", img: "shark.png" },
    { name: "Spin the wheel Website", type: "fun", desc: "spin the wheel and hope to win i guess, self explanatory", tags: ["HTML", "CSS", "JavaScript"], url: "https://pastel-bunni.github.io/shittyspinwheel3/", code: "https://github.com/pastel-bunni/shittyspinwheel3", img: "lets-go-gambling.gif" }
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

  function card(s) {
    var shot = s.img ? '<img src="' + esc(s.img) + '" alt="' + esc(s.name) + ' screenshot">' : esc(s.name);
    var live = s.url ? '<a class="pill" href="' + esc(s.url) + '" target="_blank" rel="noopener">Visit site</a>' : '<span class="soon">Link coming soon</span>';
    var code = s.code ? '<a class="pill" href="' + esc(s.code) + '" target="_blank" rel="noopener">View code</a>' : '';
    return '<article data-type="' + (s.type || "") + '" class="proj glass"><div class="shot">' + shot + '</div><h3>' + esc(s.name) + '</h3><p>' + esc(s.desc) + '</p>' +
      '<div class="tags">' + s.tags.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + '</div><div class="links">' + live + code + '</div></article>';
  }
  function isTemplate(s) { return ["music", "place", "event", "business"].indexOf(s.type) !== -1; }

  $("grid").innerHTML = SITES.filter(isTemplate).map(card).join("");
  $("mine").innerHTML = SITES.filter(function (s) { return !isTemplate(s); }).map(card).join("");

  // play the closing animation before the section actually hides
  document.querySelectorAll(".group").forEach(function (group) {
    var timer;
    group.querySelector("summary").addEventListener("click", function (e) {
      if (!group.open || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      if (group.classList.contains("closing")) { // clicked again: stay open
        clearTimeout(timer);
        group.classList.remove("closing");
        return;
      }
      group.classList.add("closing");
      timer = setTimeout(function () {
        group.open = false;
        group.classList.remove("closing");
      }, 400);
    });
  });

  var buttons = document.querySelectorAll("[data-filter]");
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var want = button.dataset.filter;
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", b === button); });
      document.querySelectorAll("#grid .proj").forEach(function (card) {
        card.hidden = want !== "all" && card.dataset.type !== want;
        card.classList.remove("show");
        void card.offsetWidth;
        card.classList.add("show");
      });
    });
  });
})();

(function () {
  function back(x) { return 610 + 22 * Math.sin(x / 170); }
  function front(x) { return 705 + 16 * Math.sin(x / 230 + 2); }
  function hill(f, fill) {
    var d = "M0 800";
    for (var x = 0; x <= 1200; x += 20) d += "L" + x + " " + f(x).toFixed(1);
    return '<path fill="' + fill + '" d="' + d + 'L1200 800Z"/>';
  }
  function stones(f, scale, fill, edge, xs) {
    return xs.map(function (x, i) {
      var d = i % 3 === 1
        ? "M-6 12V-44H-22V-56H-6V-74H6V-56H22V-44H6V12Z"
        : "M-20 12V-40C-20 -66 20 -66 20 -40V12Z";
      return '<path fill="' + fill + '" stroke="' + edge + '" stroke-width="1.5" transform="translate(' + x + ' ' + f(x).toFixed(1) +
        ') rotate(' + [-3, 0, 3][i % 3] + ') scale(' + scale + ')" d="' + d + '"/>';
    }).join("");
  }
  var fence = "";
  for (var x = 0; x <= 1200; x += 34) fence += "M" + x + " 800V735l3-10 3 10V800Z";
  document.body.insertAdjacentHTML("afterbegin",
    '<svg id="yard" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
    '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050307"/><stop offset=".75" stop-color="#2a0710"/></linearGradient></defs>' +
    '<rect width="1200" height="800" fill="url(#sky)"/>' +
    stones(back, .7, "#1c0a10", "#4a1c28", [90, 170, 300, 430, 790, 900, 1040, 1130]) +
    hill(back, "#1c0a10") +
    stones(front, 1, "#14070c", "#55212e", [60, 240, 350, 870, 990, 1140]) +
    hill(front, "#0d0508") +
    '<path stroke="#000" stroke-width="7" stroke-linecap="round" fill="none" d="M180 715Q192 620 178 545M184 625Q225 595 232 560M182 590Q145 570 138 530"/>' +
    '<path fill="#000" d="' + fence + 'M0 750h1200v5H0Z"/></svg>' +
    '<div id="moon" aria-hidden="true"></div>' +
    '<canvas id="rain" aria-hidden="true"></canvas>');

  var c = document.getElementById("rain"), g = c.getContext("2d"), drops = [];
  function size() {
    c.width = innerWidth; c.height = innerHeight;
    drops = [];
    for (var i = 0; i < innerWidth / 14; i++) drops.push({ x: Math.random() * c.width, y: Math.random() * c.height, r: 1 + Math.random() * 2.5, v: .5 + Math.random() * .8, s: Math.random() * 6.28 });
  }
  var last = 0;
  function draw(now) {
    requestAnimationFrame(draw);
    if (now - last < 32) return; // about 30 frames a second
    last = now || 0;
    g.clearRect(0, 0, c.width, c.height);
    g.fillStyle = "rgba(255,255,255,.75)";
    g.beginPath();
    drops.forEach(function (d) {
      g.moveTo(d.x + d.r, d.y); g.arc(d.x, d.y, d.r, 0, 6.29);
      d.s += .02; d.y += d.v; d.x += Math.sin(d.s) * .4; // gentle sway
      if (d.y > c.height + 4) { d.y = -4; d.x = Math.random() * c.width; }
    });
    g.fill();
  }
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    size(); addEventListener("resize", size); draw();
  }
})();
