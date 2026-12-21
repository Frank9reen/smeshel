(() => {
  const dialog = document.querySelector(".lightbox");
  const photos = Array.from(document.querySelectorAll(".gallery-photo"));
  if (!photos.length || typeof dialog?.showModal !== "function") return;

  const preview = dialog.querySelector("img");
  const caption = dialog.querySelector(".lightbox-caption");
  const count = dialog.querySelector(".lightbox-count");
  const close = dialog.querySelector(".lightbox-close");
  let index = 0;
  let opener;

  function showPhoto(nextIndex) {
    index = (nextIndex + photos.length) % photos.length;
    const link = photos[index];
    preview.src = link.href;
    preview.alt = link.querySelector("img").alt;
    caption.textContent = link.dataset.caption;
    count.textContent = `${index + 1} / ${photos.length}`;
  }

  photos.forEach((photo, photoIndex) => {
    photo.setAttribute("aria-haspopup", "dialog");
    photo.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = photo;
      showPhoto(photoIndex);
      dialog.showModal();
      close.focus();
    });
  });

  dialog.querySelector(".lightbox-prev").addEventListener("click", () => showPhoto(index - 1));
  dialog.querySelector(".lightbox-next").addEventListener("click", () => showPhoto(index + 1));
  dialog.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(index + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => opener?.focus());
})();
