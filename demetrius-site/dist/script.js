var CATEGORIES = {
  "operational-work": {
    title: "Operational Work",
    tagline: "The business behind the brand.",
    roles: ["lori-harvey-enterprises", "wells-fargo", "trevante-rhodes", "mid-city-neighborhood-council"]
  },
  "behind-the-camera": {
    title: "Behind the Camera",
    tagline: "Building the show.",
    roles: ["naacp-image-awards", "true-transitions", "mcamf-2027", "woman-evolve"]
  },
  "in-front-of-the-camera": {
    title: "In Front of the Camera",
    tagline: "The face and the voice.",
    roles: ["onside", "true-transitions-host", "fabletics-men", "dr-sebi-cell-food", "monarch-athletic-club", "modeling-still-photography"]
  }
};

var ROLES = {
  "lori-harvey-enterprises": {
    cat: "operational-work",
    name: "Lori Harvey Enterprises",
    line: "Director of Financial Strategy and Business Operations, 2020 to 2023",
    short: "I ran the business side of a growing brand portfolio: operations, the creative team, and commercial partnerships from $30K to $150K+.",
    body: [
      "I ran the business side of a growing brand portfolio: operations, the creative team, and commercial partnerships from $30K to $150K+. Inside that run, SKN by LH generated $306K in revenue with national press coverage and a sellout, and the Lori Harvey x Naked Wardrobe collaboration launched at Nordstrom."
    ],
    proof: "$30K to $150K+ partnerships · $306K SKN by LH revenue · Nordstrom launch",
    subs: [
      { h: "Naked Wardrobe at Nordstrom", p: "The Lori Harvey x Naked Wardrobe collaboration launched at Nordstrom." },
      { h: "SKN by LH", p: "SKN by LH generated $306K in revenue with national press coverage and a sellout." }
    ],
    facts: [
      ["Role", "Director of Financial Strategy and Business Operations"],
      ["Years", "2020 to 2023"],
      ["Partnerships", "$30K to $150K+"],
      ["SKN by LH", "$306K in revenue"],
      ["Retail", "Lori Harvey x Naked Wardrobe at Nordstrom"]
    ],
    actions: [
      { label: "View Selected Work", href: "#/", homeWork: true, gold: true },
      { label: "Get in Touch", href: "#/contact" }
    ]
  },
  "wells-fargo": {
    cat: "operational-work",
    name: "Wells Fargo",
    line: "Relationship Associate, Restaurant Finance, 2013 to 2019",
    short: "I built my foundation in finance, structuring credit facilities from $1M to $30M for national restaurant operators, with $100M+ in portfolio exposure.",
    body: [
      "I built my foundation in finance, structuring credit facilities from $1M to $30M for national restaurant operators, with $100M+ in portfolio exposure across clients that included Nobu and McDonald's operators."
    ],
    proof: "$100M+ portfolio exposure · $1M to $30M credit facilities",
    subs: [
      { h: "Portfolio", p: "$100M+ in portfolio exposure across national restaurant operators." },
      { h: "Credit Facilities", p: "Credit facilities from $1M to $30M, for clients that included Nobu and McDonald's operators." }
    ],
    facts: [
      ["Role", "Relationship Associate, Restaurant Finance"],
      ["Years", "2013 to 2019"],
      ["Portfolio Exposure", "$100M+"],
      ["Credit Facilities", "$1M to $30M"],
      ["Clients Included", "Nobu and McDonald's operators"]
    ],
    actions: [
      { label: "About Demetrius", href: "#/about", gold: true },
      { label: "Get in Touch", href: "#/contact" }
    ]
  },
  "trevante-rhodes": {
    cat: "operational-work",
    name: "Trevante Rhodes",
    line: "Chief of Staff, 2017 to 2020",
    short: "As Chief of Staff to the star of Moonlight, Bird Box, and Hulu's Mike, I ran the enterprises around the talent.",
    body: [
      "As Chief of Staff to the star of Moonlight, Bird Box, and Hulu's Mike, I ran the enterprises around the talent, including the Gail McKay Foundation. One point of contact for the business, the schedule, and the execution."
    ],
    proof: "Chief of Staff · Enterprises and foundation operations",
    subs: [
      { h: "On Screen", p: "Moonlight, Bird Box, and Hulu's Mike." },
      { h: "Enterprises", p: "The enterprises around the talent, including the Gail McKay Foundation." }
    ],
    facts: [
      ["Role", "Chief of Staff"],
      ["Years", "2017 to 2020"],
      ["Principal", "Trevante Rhodes"],
      ["Known For", "Moonlight, Bird Box, Mike"],
      ["Included", "The Gail McKay Foundation"]
    ],
    actions: [
      { label: "About Demetrius", href: "#/about", gold: true },
      { label: "Get in Touch", href: "#/contact" }
    ]
  },
  "mid-city-neighborhood-council": {
    cat: "operational-work",
    name: "Mid City Neighborhood Council",
    line: "Treasurer",
    short: "Elected civic leadership in my own neighborhood.",
    body: [
      "Elected civic leadership in my own neighborhood. I serve as Treasurer of the Mid City Neighborhood Council in Los Angeles, where I lead the Spot It. Snap It. Fix It. infrastructure campaign."
    ],
    proof: "Treasurer · Civic leadership",
    subs: [],
    facts: [
      ["Role", "Treasurer"],
      ["Organization", "Mid City Neighborhood Council"],
      ["Based", "Los Angeles, California"],
      ["Campaign", "Spot It. Snap It. Fix It."]
    ],
    actions: [{ label: "Get in Touch", href: "#/contact", gold: true }]
  },
  "naacp-image-awards": {
    cat: "behind-the-camera",
    name: "NAACP Image Awards",
    line: "Social Campaign Production, 56th NAACP Image Awards",
    short: "I produced the social media campaign for the 56th NAACP Image Awards nominations special — 42M impressions, 26M accounts reached.",
    body: [
      "I produced the social media campaign for the 56th NAACP Image Awards nominations special. The campaign generated 42M impressions and reached 26M accounts."
    ],
    proof: "42M impressions · 26M accounts reached",
    subs: [],
    facts: [
      ["Role", "Social Campaign Production"],
      ["Event", "56th NAACP Image Awards"],
      ["Impressions", "42M"],
      ["Accounts Reached", "26M"]
    ],
    media: { src: "assets/naacp-awards.jpg", alt: "Demetrius Holmes standing at the 56th NAACP Image Awards wall" },
    actions: [{ label: "Get in Touch", href: "#/contact", gold: true }]
  },
  "true-transitions": {
    cat: "behind-the-camera",
    name: "True Transitions",
    line: "Founder and Executive Producer",
    short: "I created True Transitions as a production platform for real conversations and real opportunities.",
    body: [
      "I created True Transitions as a production platform for real conversations and real opportunities. The interview series is live, and the HBCU Visions Tour, a live experience built for college auditoriums, is in development."
    ],
    proof: "Founder · Executive Producer · Tour in development",
    subs: [
      { h: "The Series", p: "The interview series is live." },
      { h: "In Development", p: "The HBCU Visions Tour, a live experience built for college auditoriums, is in development." }
    ],
    facts: [
      ["Role", "Founder and Executive Producer"],
      ["Platform", "True Transitions"],
      ["Series", "Interview series, live"],
      ["In Development", "HBCU Visions Tour"]
    ],
    media: { src: "assets/true-transitions-thumb.jpg", alt: "True Transitions episode thumbnail — Trust the Process, Part Two, with Jonathan McReynolds", href: "https://www.youtube.com/watch?v=YcPv8XLtI2o", badge: "Watch True Transitions" },
    actions: [
      { label: "Watch True Transitions", href: "https://www.youtube.com/@truetransitions", external: true, gold: true },
      { label: "Watch This Episode", href: "https://www.youtube.com/watch?v=YcPv8XLtI2o", external: true },
      { label: "True Transitions as Host", href: "#/role/true-transitions-host" }
    ]
  },
  "mcamf-2027": {
    cat: "behind-the-camera",
    name: "Mid-City Arts and Music Festival 2027",
    line: "Executive Producer, Main Stage",
    short: "I executive produce the main stage of the Mid-City Arts and Music Festival, returning May 15, 2027 in Los Angeles.",
    body: [
      "I executive produce the main stage of the Mid-City Arts and Music Festival, returning May 15, 2027 in Los Angeles, and lead its partnership work."
    ],
    proof: "Executive Producer · May 15, 2027",
    subs: [],
    facts: [
      ["Role", "Executive Producer, Main Stage"],
      ["Event", "Mid-City Arts and Music Festival 2027"],
      ["Date", "May 15, 2027"],
      ["Location", "Los Angeles, California"]
    ],
    actions: [{ label: "Get in Touch", href: "#/contact", gold: true }]
  },
  "woman-evolve": {
    cat: "behind-the-camera",
    name: "Woman Evolve",
    line: "Associate Producing, September 2026",
    short: "Associate producing on the Woman Evolve production in September 2026, working the shoot days behind the camera.",
    body: [
      "Associate producing on the Woman Evolve production in September 2026, working the shoot days behind the camera."
    ],
    proof: "Associate producing · Live production",
    subs: [],
    facts: [
      ["Role", "Associate Producing"],
      ["Production", "Woman Evolve"],
      ["When", "September 2026"]
    ],
    actions: [{ label: "Get in Touch", href: "#/contact", gold: true }]
  },
  "onside": {
    cat: "in-front-of-the-camera",
    name: "ONSIDE",
    line: "Live Host, through LYVE Studios",
    short: "Through LYVE Studios, I host TikTok Shop Live broadcasts for ONSIDE, the men's personal care brand backed by Jayson Tatum and Jude Bellingham and sold at Target.",
    body: [
      "Through LYVE Studios, I host TikTok Shop Live broadcasts for ONSIDE, the men's personal care brand backed by Jayson Tatum and Jude Bellingham and sold at Target. I demonstrate products, answer shoppers' questions, and sell live."
    ],
    proof: "TikTok Shop Live · Backed by Jayson Tatum and Jude Bellingham · Sold at Target",
    subs: [],
    facts: [
      ["Role", "Live Host"],
      ["Through", "LYVE Studios"],
      ["Brand", "ONSIDE — men's personal care"],
      ["Backed By", "Jayson Tatum and Jude Bellingham"],
      ["Sold At", "Target"],
      ["Format", "TikTok Shop Live"]
    ],
    media: { tiktokId: "7698824683164126477", title: "ONSIDE broadcast 1 on TikTok" },
    actions: [
      { label: "Open the Full Work Example", href: "#/portfolio/onside-live-commerce", gold: true },
      { label: "Watch on TikTok", href: "https://www.tiktok.com/@useonside/video/7698824683164126477", external: true }
    ]
  },
  "true-transitions-host": {
    cat: "in-front-of-the-camera",
    name: "True Transitions",
    line: "Host",
    short: "I host the True Transitions interview series, holding real conversations with people building real things.",
    body: [
      "I host the True Transitions interview series, holding real conversations with people building real things."
    ],
    proof: "Host · Interview series",
    subs: [],
    facts: [
      ["Role", "Host"],
      ["Series", "True Transitions interview series"],
      ["Also", "Founder and Executive Producer"]
    ],
    media: { src: "assets/true-transitions-thumb.jpg", alt: "True Transitions episode thumbnail — Trust the Process, Part Two, with Jonathan McReynolds", href: "https://www.youtube.com/watch?v=YcPv8XLtI2o", badge: "Watch True Transitions" },
    actions: [
      { label: "Watch True Transitions", href: "https://www.youtube.com/@truetransitions", external: true, gold: true },
      { label: "True Transitions Behind the Camera", href: "#/role/true-transitions" }
    ]
  },
  "fabletics-men": {
    cat: "in-front-of-the-camera",
    name: "Fabletics Men",
    line: "Brand Partner",
    short: "Partner content with Fabletics Men, featuring monthly menswear across my platforms.",
    body: [
      "Partner content with Fabletics Men, featuring monthly menswear across my platforms."
    ],
    proof: "Brand partner · Menswear content",
    subs: [],
    facts: [
      ["Role", "Brand Partner"],
      ["Brand", "Fabletics Men"],
      ["Content", "Monthly menswear across my platforms"]
    ],
    actions: [{ label: "Get in Touch", href: "#/contact", gold: true }]
  },
  "dr-sebi-cell-food": {
    cat: "in-front-of-the-camera",
    name: "Dr. Sebi's Cell Food",
    line: "Brand Campaign Creator, 21-Day Detox",
    short: "I fronted the 21-Day Detox as a serialized Instagram campaign, taking followers week by week through the program with Reels and Stories.",
    body: [
      "I fronted the 21-Day Detox as a serialized Instagram campaign, taking followers week by week through the program with Reels and Stories. The series became the strongest non-follower reach format on my page."
    ],
    proof: "Instagram campaign · Serialized Reels series · Top accounts-reached posts on the page",
    subs: [],
    facts: [
      ["Role", "Brand Campaign Creator"],
      ["Brand", "Dr. Sebi's Cell Food"],
      ["Campaign", "21-Day Detox"],
      ["Format", "Serialized Instagram Reels and Stories"]
    ],
    media: { src: "assets/dr-sebi-banner.jpg", alt: "Demetrius Holmes on set in a kitchen during the Dr. Sebi's Cell Food campaign" },
    actions: [{ label: "Get in Touch", href: "#/contact", gold: true }]
  },
  "monarch-athletic-club": {
    cat: "in-front-of-the-camera",
    name: "Monarch Athletic Club",
    line: "Brand Campaign Face",
    short: "I fronted campaign work for Monarch Athletic Club, the luxury athletic club and wellness brand, and my imagery runs across their website.",
    body: [
      "I fronted campaign work for Monarch Athletic Club, the luxury athletic club and wellness brand, and my imagery runs across their website."
    ],
    proof: "Campaign face · Imagery across monarchclubs.com · Luxury wellness",
    subs: [],
    facts: [
      ["Role", "Brand Campaign Face"],
      ["Brand", "Monarch Athletic Club"],
      ["Website", "monarchclubs.com"]
    ],
    media: { src: "assets/headshot-gray-suit.jpg", alt: "Portrait of Demetrius Holmes in a grey suit and turtleneck, smiling" },
    actions: [
      { label: "Monarch Athletic Club", href: "https://monarchclubs.com/", external: true, gold: true },
      { label: "Get in Touch", href: "#/contact" }
    ]
  },
  "modeling-still-photography": {
    cat: "in-front-of-the-camera",
    name: "Modeling and Still Photography",
    line: "Modeling and Still Photography",
    short: "Modeling and still photography for brand campaigns and editorials.",
    body: [
      "Modeling and still photography for brand campaigns and editorials."
    ],
    proof: "Modeling · Still photography",
    subs: [],
    facts: [
      ["Work", "Modeling and still photography"],
      ["For", "Brand campaigns and editorials"]
    ],
    actions: [
      { label: "View Media Kit", href: "assets/demetrius-holmes-media-kit.pdf", external: true, gold: true },
      { label: "Get in Touch", href: "#/contact" }
    ]
  }
};

function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;"); }

function roleRow(id){
  var r = ROLES[id];
  return '<a class="role-row" href="#/role/' + id + '" data-nav><div class="rr-main"><h3>' + esc(r.name) + '</h3><p>' + esc(r.line) + '</p></div><span class="arrow">&rarr;</span></a>';
}

function storyCard(id){
  var r = ROLES[id];
  var story = r.body.map(function(p){ return "<p>" + esc(p) + "</p>"; }).join("");
  return '<article class="story-card" id="story-' + id + '"><h3>' + esc(r.name) + '</h3><div class="role-line">' + esc(r.line) + '</div>' + story +
    '<div class="proof-line"><span class="pl-label">PROOF</span>' + esc(r.proof) + '</div>' +
    '<a class="sc-link" href="#/role/' + id + '" data-nav>Read the full ' + esc(r.name) + ' chapter &rarr;</a></article>';
}

function renderCareerOverview(){
  var html = "";
  Object.keys(CATEGORIES).forEach(function(key){
    var c = CATEGORIES[key];
    html += '<section class="lane" id="lane-' + key + '"><div class="lane-head"><hr class="gold-rule" /><h2>' + esc(c.title) + '</h2><p class="lane-tag">' + esc(c.tagline) + '</p></div><div class="story-list">';
    c.roles.forEach(function(id){ html += storyCard(id); });
    html += '</div></section>';
  });
  document.getElementById("careerOverview").innerHTML = html;
}

function renderAboutRoles(){
  var order = ["lori-harvey-enterprises","wells-fargo","trevante-rhodes","mid-city-neighborhood-council","naacp-image-awards","true-transitions","mcamf-2027","woman-evolve","onside","true-transitions-host","fabletics-men","dr-sebi-cell-food","modeling-still-photography"];
  document.getElementById("aboutRoles").innerHTML = order.map(roleRow).join("");
}

function scrollToLane(key){
  var el = document.getElementById("lane-" + key);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showView(id){
  var views = document.querySelectorAll(".view");
  for (var i = 0; i < views.length; i++) views[i].classList.remove("active");
  document.getElementById(id).classList.add("active");
}

function setCurrent(route){
  var links = document.querySelectorAll(".nav-links > a[data-route]");
  for (var i = 0; i < links.length; i++){
    if (links[i].getAttribute("data-route") === route) links[i].setAttribute("aria-current","page");
    else links[i].removeAttribute("aria-current");
  }
}

function closeMenus(){
  document.getElementById("careerDropdown").classList.remove("open");
  document.getElementById("careerBtn").setAttribute("aria-expanded","false");
  document.getElementById("navLinks").classList.remove("open");
  document.getElementById("menuBtn").setAttribute("aria-expanded","false");
}

function renderCategory(key){
  if (!CATEGORIES[key]) key = "operational-work";
  window.__pendingLane = key;
  showView("view-career");
}

function renderRole(id){
  var r = ROLES[id];
  if (!r) { renderRole("lori-harvey-enterprises"); return; }
  var c = CATEGORIES[r.cat];
  var catLink = document.getElementById("roleCrumbCat");
  catLink.textContent = c.title;
  catLink.setAttribute("href", "#/career/" + r.cat);
  document.getElementById("roleCrumbName").textContent = r.name;
  document.getElementById("roleTitle").textContent = r.name;
  document.getElementById("roleLine").textContent = r.line;
  var mediaHtml = "";
  if (r.media && r.media.tiktokId) {
    mediaHtml = '<iframe class="tiktok-player" src="https://www.tiktok.com/player/v1/' + esc(r.media.tiktokId) + '" title="' + esc(r.media.title) + '" loading="lazy" allow="fullscreen" allowfullscreen></iframe>';
  } else if (r.media) {
    var img = '<img src="' + r.media.src + '" alt="' + esc(r.media.alt) + '" />';
    if (r.media.href) {
      mediaHtml = '<a class="media-frame" href="' + r.media.href + '" target="_blank" rel="noopener">' + img + '<span class="play-badge">&#9654; ' + esc(r.media.badge || "Watch") + '</span></a>';
    } else {
      mediaHtml = '<div class="media-frame">' + img + '</div>';
    }
  }
  document.getElementById("roleMedia").innerHTML = mediaHtml;
  document.getElementById("roleBody").innerHTML = r.body.map(function(p){ return "<p>" + esc(p) + "</p>"; }).join("");
  document.getElementById("roleProof").innerHTML = r.proof ? '<div class="detail-proof"><span class="pl-label">PROOF</span>' + esc(r.proof) + '</div>' : "";
  document.getElementById("roleSubs").innerHTML = (r.subs || []).map(function(s){
    return '<div class="sub-block"><h4>' + esc(s.h) + '</h4><p>' + esc(s.p) + '</p></div>';
  }).join("");
  document.getElementById("roleFacts").innerHTML = r.facts.map(function(f){
    return "<dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd>";
  }).join("");
  document.getElementById("roleActions").innerHTML = (r.actions || []).map(function(a){
    var cls = "btn " + (a.gold ? "btn-gold" : "btn-ghost");
    var ext = a.external ? ' target="_blank" rel="noopener"' : " data-nav";
    if (a.homeWork) return '<a class="' + cls + '" href="#/" data-nav data-homework="1">' + esc(a.label) + '</a>';
    return '<a class="' + cls + '" href="' + a.href + '"' + ext + '>' + esc(a.label) + '</a>';
  }).join("");
  var siblings = c.roles.filter(function(x){ return x !== id; });
  var nextHtml = '<a class="btn btn-ghost" href="#/career/' + r.cat + '" data-nav>&larr; ' + esc(c.title) + '</a>';
  siblings.forEach(function(sid){
    nextHtml += '<a class="btn btn-ghost" href="#/role/' + sid + '" data-nav>' + esc(ROLES[sid].name) + ' &rarr;</a>';
  });
  document.getElementById("roleNext").innerHTML = nextHtml;
  showView("view-role");
}

function scrollToWork(){
  var el = document.getElementById("selected-work");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function route(){
  closeMenus();
  var hash = location.hash || "#/";
  var parts = hash.replace(/^#\//, "").split("/");
  var head = parts[0] || "";
  if (hash === "#/" || hash === "#" || hash === "") {
    showView("view-home"); setCurrent("home");
  } else if (head === "career" && parts[1]) {
    renderCategory(parts[1]); setCurrent("");
  } else if (head === "career") {
    showView("view-career"); setCurrent("");
  } else if (head === "role" && parts[1]) {
    renderRole(parts[1]); setCurrent("");
  } else if (head === "portfolio") {
    showView("view-portfolio"); setCurrent("portfolio");
  } else if (head === "about") {
    showView("view-about"); setCurrent("about");
  } else if (head === "contact") {
    showView("view-contact"); setCurrent("contact");
  } else {
    showView("view-home"); setCurrent("home");
  }
  if (!(hash === "#/" && window.__pendingWork) && !window.__pendingLane) window.scrollTo(0, 0);
  if (window.__pendingWork) { window.__pendingWork = false; setTimeout(scrollToWork, 60); }
  if (window.__pendingLane) { var lane = window.__pendingLane; window.__pendingLane = null; window.scrollTo(0, 0); setTimeout(function(){ scrollToLane(lane); }, 60); }
}

document.getElementById("careerBtn").addEventListener("click", function(e){
  e.stopPropagation();
  var dd = document.getElementById("careerDropdown");
  var open = dd.classList.toggle("open");
  this.setAttribute("aria-expanded", open ? "true" : "false");
});
document.addEventListener("click", function(e){
  var dd = document.getElementById("careerDropdown");
  if (!e.target.closest(".career-wrap")) { dd.classList.remove("open"); document.getElementById("careerBtn").setAttribute("aria-expanded","false"); }
});
document.addEventListener("keydown", function(e){ if (e.key === "Escape") closeMenus(); });
document.getElementById("menuBtn").addEventListener("click", function(){
  var nav = document.getElementById("navLinks");
  var open = nav.classList.toggle("open");
  this.setAttribute("aria-expanded", open ? "true" : "false");
});
document.getElementById("viewWorkBtn").addEventListener("click", function(e){
  e.preventDefault(); scrollToWork();
});
document.getElementById("contactWorkBtn").addEventListener("click", function(){
  window.__pendingWork = true;
});
document.addEventListener("click", function(e){
  var a = e.target.closest("[data-homework]");
  if (a) window.__pendingWork = true;
});

renderCareerOverview();
renderAboutRoles();
window.addEventListener("hashchange", route);
route();
