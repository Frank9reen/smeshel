(() => {
  const frame = document.querySelector(".show-video-frame");
  const video = frame?.querySelector("video");
  const playButton = frame?.querySelector(".show-video-play");
  if (!playButton || typeof video?.play !== "function" || !video.canPlayType("video/mp4")) return;

  playButton.addEventListener("click", () => {
    const hadFocus = document.activeElement === playButton;
    video.controls = true;
    playButton.hidden = true;
    if (hadFocus) video.focus({ preventScroll: true });
    video.play()?.catch(() => {
      // If the browser rejects play(), the native controls are already available.
    });
  }, { once: true });
  playButton.hidden = false;
  video.controls = false;
})();
