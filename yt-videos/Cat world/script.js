// ============================================================
// OPTIONAL FREE CLOUD CONFIG (Cloudinary + Supabase)
// Leave blank to run in instant Local Preview Mode
// ============================================================
const CLOUD_CONFIG = {
  cloudinaryCloudName: "",   // e.g. "my-cats-world"
  cloudinaryUploadPreset: "" // e.g. "cats_unsigned"
};

const photoGrid = document.getElementById("photoGrid");
const videoGrid = document.getElementById("videoGrid");
const photoCounter = document.getElementById("photoCounter");
const videoCounter = document.getElementById("videoCounter");
const hiddenPhotoInput = document.getElementById("hiddenPhotoInput");

const miniplayer = document.getElementById("miniplayer");
const miniplayerFrame = document.getElementById("miniplayerFrame");
const miniplayerTitle = document.getElementById("miniplayerTitle");
const closeMiniplayer = document.getElementById("closeMiniplayer");

let activePhotoCard = null;

// Update status pill if Cloudinary is configured
if (CLOUD_CONFIG.cloudinaryCloudName && CLOUD_CONFIG.cloudinaryUploadPreset) {
  document.getElementById("storageStatus").textContent = "Cloud Sync Active";
}

// ============================================================
// 1. CREATE PHOTO & VIDEO CARDS
// ============================================================
function createPhotoCard(index) {
  const card = document.createElement("article");
  card.className = "media-card";
  card.innerHTML = `
    <div class="slot-visual empty" title="Click to upload a cat photo">
      <div class="empty-prompt">
        <span>🐾</span>
        <small>Click to Add Cat Photo #${index}</small>
      </div>
    </div>
    <div class="card-footer">
      <input class="cat-caption" type="text" placeholder="Cat's name or caption..." />
    </div>
  `;

  const visual = card.querySelector(".slot-visual");
  visual.addEventListener("click", () => {
    activePhotoCard = card;
    hiddenPhotoInput.click();
  });

  return card;
}

function createVideoCard(index) {
  const card = document.createElement("article");
  card.className = "media-card";
  card.innerHTML = `
    <div class="slot-visual empty">
      <div class="video-url-box">
        <input type="url" placeholder="Paste YouTube or Shorts link..." aria-label="YouTube URL" />
        <button type="button">Load Video #${index}</button>
      </div>
    </div>
    <div class="card-footer">
      <input class="cat-caption" type="text" placeholder="Video title or cat name..." />
      <button type="button" class="mini-btn hidden">Miniplayer</button>
    </div>
  `;

  const urlInput = card.querySelector("input[type='url']");
  const loadBtn = card.querySelector(".video-url-box button");
  const miniBtn = card.querySelector(".mini-btn");
  const visual = card.querySelector(".slot-visual");
  const captionInput = card.querySelector(".cat-caption");

  loadBtn.addEventListener("click", () => {
    const videoId = extractYouTubeId(urlInput.value.trim());
    if (!videoId) {
      urlInput.style.borderColor = "#c93b2b";
      urlInput.placeholder = "Invalid YouTube link — try again";
      return;
    }

    visual.classList.remove("empty");
    visual.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${videoId}?rel=0"
        title="Cat YouTube video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    `;

    miniBtn.classList.remove("hidden");
    miniBtn.addEventListener("click", () => {
      openMiniplayer(videoId, captionInput.value || `Cat Video #${index}`);
    });
  });

  return card;
}

// ============================================================
// 2. ADD SLOTS & DROPDOWN MENUS
// ============================================================
function addSlots(type, count) {
  const grid = type === "photo" ? photoGrid : videoGrid;
  const currentTotal = grid.children.length;

  for (let i = 1; i <= count; i++) {
    const card =
      type === "photo"
        ? createPhotoCard(currentTotal + i)
        : createVideoCard(currentTotal + i);
    grid.appendChild(card);
  }

  updateCounters();
}

function updateCounters() {
  photoCounter.textContent = `${photoGrid.children.length} Slots`;
  videoCounter.textContent = `${videoGrid.children.length} Slots`;
}

// Handle "+ Add Box" buttons and dropdown options
document.querySelectorAll("[data-type][data-count]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.type;
    const count = parseInt(btn.dataset.count, 10);
    addSlots(type, count);
    closeAllDropdowns();
  });
});

// Toggle dropdown menus
document.querySelectorAll(".btn-dropdown-toggle").forEach((toggle) => {
  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const targetMenu = document.getElementById(toggle.dataset.menu);
    const isOpen = targetMenu.classList.contains("open");
    closeAllDropdowns();
    if (!isOpen) targetMenu.classList.add("open");
  });
});

function closeAllDropdowns() {
  document.querySelectorAll(".dropdown-menu.open").forEach((menu) => {
    menu.classList.remove("open");
  });
}

document.addEventListener("click", closeAllDropdowns);

// ============================================================
// 3. PHOTO UPLOAD + IN-BROWSER CANVAS COMPRESSION
// ============================================================
hiddenPhotoInput.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file || !activePhotoCard) return;

  const compressedBlob = await compressImage(file, 1200, 0.82);
  let displayUrl = URL.createObjectURL(compressedBlob);

  // If Cloudinary keys are set, upload to free cloud storage
  if (CLOUD_CONFIG.cloudinaryCloudName && CLOUD_CONFIG.cloudinaryUploadPreset) {
    const formData = new FormData();
    formData.append("file", compressedBlob);
    formData.append("upload_preset", CLOUD_CONFIG.cloudinaryUploadPreset);

    try {
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_CONFIG.cloudinaryCloudName}/image/upload`,
        { method: "POST", body: formData }
      );
      const data = await res.json();
      if (data.secure_url) displayUrl = data.secure_url;
    } catch (err) {
      console.error("Cloud upload failed, falling back to local preview:", err);
    }
  }

  const visual = activePhotoCard.querySelector(".slot-visual");
  visual.classList.remove("empty");
  visual.innerHTML = `<img src="${displayUrl}" alt="Uploaded cat" />`;
  hiddenPhotoInput.value = "";
});

function compressImage(file, maxWidth, quality) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxWidth / img.width);
      const canvas = document.createElement("canvas");
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => resolve(blob), "image/jpeg", quality);
    };
    img.src = URL.createObjectURL(file);
  });
}

// ============================================================
// 4. YOUTUBE ID EXTRACTOR & FLOATING MINIPLAYER
// ============================================================
function extractYouTubeId(url) {
  const pattern =
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(pattern);
  return match ? match[1] : null;
}

function openMiniplayer(videoId, title) {
  miniplayerTitle.textContent = title;
  miniplayerFrame.innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0"
      title="${title}"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen>
    </iframe>
  `;
  miniplayer.classList.remove("hidden");
}

closeMiniplayer.addEventListener("click", () => {
  miniplayer.classList.add("hidden");
  miniplayerFrame.innerHTML = "";
});

// ============================================================
// INITIALIZE: 4 Photo Boxes + 4 Video Boxes
// ============================================================
addSlots("photo", 4);
addSlots("video", 4);