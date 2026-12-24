const birthdayMonth = 7; // August (0-based)
const birthdayDay = 13;

const visitorCount = document.getElementById("visitorCount");
if (visitorCount) {
  try {
    const visitsKey = "srabantiBiographyVisitCount";
    const sessionKey = "srabantiBiographyVisitRecorded";
    let visits = Number.parseInt(localStorage.getItem(visitsKey) || "0", 10);
    if (!Number.isFinite(visits)) visits = 0;

    if (!sessionStorage.getItem(sessionKey)) {
      visits += 1;
      localStorage.setItem(visitsKey, String(visits));
      sessionStorage.setItem(sessionKey, "true");
    }

    visitorCount.textContent = visits.toLocaleString();
  } catch {
    visitorCount.textContent = "1";
  }
}

function isBirthday(date = new Date()) {
  return date.getMonth() === birthdayMonth && date.getDate() === birthdayDay;
}

function celebrate() {
  const container = document.getElementById("confetti");
  container.innerHTML = "";
  const colors = ["#f7c948", "#ffffff", "#ef476f", "#06d6a0", "#118ab2"];

  for (let i = 0; i < 140; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 1.2}s`;
    piece.style.animationDuration = `${2.4 + Math.random() * 2}s`;
    piece.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    container.appendChild(piece);
  }

  setTimeout(() => {
    container.innerHTML = "";
  }, 5500);
}

function showToast(message) {
  document.getElementById("toastBody").textContent = message;
  bootstrap.Toast.getOrCreateInstance(document.getElementById("birthdayToast")).show();
}

function handleBirthdayNav(event) {
  event.preventDefault();
  document.getElementById("birthday").scrollIntoView({ behavior: "smooth" });

  if (isBirthday()) {
    document.getElementById("birthdayMessage").textContent = "Happy Birthday, Srabanti! Wishing you joy and success.";
    celebrate();
    showToast("Happy Birthday, Srabanti!");
  } else {
    showToast("It is not 13 August yet. Birthday celebration will activate on Srabanti's birthday.");
  }
}

const birthdayNav = document.getElementById("birthdayNav");
const previewButton = document.getElementById("previewButton");

if (birthdayNav) birthdayNav.addEventListener("click", handleBirthdayNav);
if (previewButton) previewButton.addEventListener("click", celebrate);

if (isBirthday()) {
  document.getElementById("birthdayMessage").textContent = "Today is her birthday — wishing Srabanti a wonderful day!";
  window.addEventListener("load", () => celebrate(), { once: true });
}

const birthdayCountdown = document.getElementById("birthdayCountdown");
if (birthdayCountdown) {
  let countdownBirthdayCelebrated = false;
  function updateBirthdayCountdown() {
    const now = new Date();
    let target = new Date(now.getFullYear(), birthdayMonth, birthdayDay, 0, 0, 0);

    if (now >= new Date(now.getFullYear(), birthdayMonth, birthdayDay + 1, 0, 0, 0)) {
      target = new Date(now.getFullYear() + 1, birthdayMonth, birthdayDay, 0, 0, 0);
    } else if (now >= target && now.getMonth() === birthdayMonth && now.getDate() === birthdayDay) {
      document.getElementById("birthdayMessage").textContent = "Happy Birthday, Srabanti!";
      document.getElementById("countdownDays").textContent = "0";
      document.getElementById("countdownHours").textContent = "0";
      document.getElementById("countdownMinutes").textContent = "0";
      document.getElementById("countdownSeconds").textContent = "0";
      if (!countdownBirthdayCelebrated) {
        countdownBirthdayCelebrated = true;
        celebrate();
      }
      return;
    }

    const difference = target.getTime() - now.getTime();
    document.getElementById("countdownDays").textContent = Math.floor(difference / 86400000);
    document.getElementById("countdownHours").textContent = Math.floor((difference / 3600000) % 24);
    document.getElementById("countdownMinutes").textContent = Math.floor((difference / 60000) % 60);
    document.getElementById("countdownSeconds").textContent = Math.floor((difference / 1000) % 60);
  }

  updateBirthdayCountdown();
  setInterval(updateBirthdayCountdown, 1000);
}

const photoGallery = document.getElementById("photoGallery");
if (photoGallery) {
  const galleryImages = [
    "https://i.pinimg.com/236x/a3/1f/bd/a31fbd52a1201b3a792f418986c6f06f.jpg",
    "https://i.pinimg.com/236x/01/e5/d0/01e5d0a446ed257ea3aed90d4fc2a164.jpg",
    "https://i.pinimg.com/236x/ad/31/16/ad3116ac5f1a8c5489a91f4061ab4543.jpg",
    "https://i.pinimg.com/236x/50/7e/93/507e93b6713061c8a20ef2e2e346c589.jpg",
    "https://i.pinimg.com/236x/49/59/bf/4959bffab81afbe38626baff15c96ce5.jpg",
    "https://i.pinimg.com/236x/7e/62/40/7e62400f9221f4e62b060469e521972c.jpg",
    "https://i.pinimg.com/236x/45/1d/cc/451dccf245e18094369cd16d81faeadc.jpg",
    "https://i.pinimg.com/236x/51/82/28/518228d49d6290879b2ab53afb760acb.jpg",
    "https://i.pinimg.com/236x/23/2e/be/232ebedb29eb0d792f8f143cf16ad17d.jpg",
    "https://i.pinimg.com/236x/ae/39/2c/ae392cb395c291b240df778f4b961983.jpg",
    "https://i.pinimg.com/236x/de/35/15/de351514280bf3da937cc615d41a9d40.jpg",
    "https://i.pinimg.com/236x/a3/57/58/a35758774ce4ccafdfe6f49e1a894c4b.jpg",
    "https://i.pinimg.com/236x/9e/41/19/9e41195f77e1b31f851716feae4ef808.jpg",
    "https://i.pinimg.com/236x/08/9f/df/089fdf54fefe3f4c030a6225c1adef24.jpg",
    "https://i.pinimg.com/236x/8a/3e/6d/8a3e6daebfc08b3b297ff3b67912f722.jpg",
    "https://i.pinimg.com/236x/27/d6/06/27d606a2804d1546ef4f7dcf90278954.jpg",
    "https://i.pinimg.com/236x/e6/87/15/e6871534fb791acef62eb12a6909ef97.jpg",
    "https://i.pinimg.com/236x/42/d4/49/42d449209d5c0e45daf56934082cfc68.jpg",
    "https://i.pinimg.com/236x/fc/4d/a6/fc4da695da484c8ce812ba7f9965211b.jpg"
  ];
  const photosPerPage = 10;
  const photoCount = galleryImages.length;
  const pageCount = Math.ceil(photoCount / photosPerPage);
  const pagination = document.getElementById("photoPagination");
  let currentPage = 1;

  function createPageItem(label, page, options = {}) {
    const item = document.createElement("li");
    item.className = `page-item${options.disabled ? " disabled" : ""}${options.active ? " active" : ""}`;

    const link = document.createElement(options.disabled ? "span" : "button");
    link.className = "page-link";
    if (!options.disabled) link.type = "button";
    link.textContent = label;
    link.setAttribute("aria-label", options.ariaLabel || label);
    if (options.active) link.setAttribute("aria-current", "page");
    if (!options.disabled) {
      link.addEventListener("click", () => renderPage(page));
    }

    item.appendChild(link);
    return item;
  }

  function renderPagination() {
    pagination.replaceChildren();
    pagination.appendChild(createPageItem("Previous", currentPage - 1, {
      disabled: currentPage === 1,
      ariaLabel: "Previous page"
    }));

    const firstVisiblePage = Math.max(1, Math.min(currentPage - 1, pageCount - 2));
    const lastVisiblePage = Math.min(pageCount, firstVisiblePage + 2);
    for (let page = firstVisiblePage; page <= lastVisiblePage; page += 1) {
      pagination.appendChild(createPageItem(String(page), page, {
        active: page === currentPage,
        ariaLabel: `Page ${page}`
      }));
    }

    pagination.appendChild(createPageItem("Next", currentPage + 1, {
      disabled: currentPage === pageCount,
      ariaLabel: "Next page"
    }));
  }

  function renderPage(page, scrollToGallery = true) {
    if (page < 1 || page > pageCount) return;
    currentPage = page;
    photoGallery.replaceChildren();
    const fragment = document.createDocumentFragment();
    const startIndex = (currentPage - 1) * photosPerPage;
    const endIndex = Math.min(startIndex + photosPerPage, photoCount);

    for (let i = startIndex; i < endIndex; i += 1) {
      const item = document.createElement("div");
      item.className = "col-6 col-md-4 col-lg-3 photo-item";

      const image = document.createElement("img");
      image.className = "gallery-photo";
      image.src = galleryImages[i % galleryImages.length];
      image.alt = `Srabanti Chatterjee photo ${i + 1}`;
      image.loading = "lazy";
      image.decoding = "async";

      const number = document.createElement("span");
      number.className = "photo-number";
      number.textContent = i + 1;

      item.append(image, number);
      fragment.appendChild(item);
    }

    photoGallery.appendChild(fragment);
    renderPagination();
    if (scrollToGallery) {
      photoGallery.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  renderPage(1, false);
}

document.querySelectorAll("img.film-poster").forEach((poster) => {
  poster.addEventListener("error", () => {
    const unavailable = document.createElement("span");
    unavailable.className = "poster-unavailable";
    unavailable.textContent = "Poster unavailable";
    poster.replaceWith(unavailable);
  });
});

