/* ==========================================
   main.js – Birthday Page Interactivity
   Handles: Audio player, video auto‑play, and
   smart audio/video coexistence
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ---------- AUDIO PLAYER ----------
  const audio = document.getElementById('bg-music');
  const playBtn = document.getElementById('play-btn');
  const video = document.querySelector('.birthday-video');

  // We'll use this to remember if the music was playing before the video interrupted.
  let musicWasPlayingBeforeVideo = false;

  // ---------- AUDIO BUTTON ----------
  if (audio && playBtn) {
    updateButtonState(false);  // starts paused

    playBtn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().then(() => {
          updateButtonState(true);
        }).catch(err => {
          console.warn('Audio play failed:', err);
        });
      } else {
        audio.pause();
        updateButtonState(false);
      }
    });
  }

  function updateButtonState(isPlaying) {
    if (!playBtn) return;
    if (isPlaying) {
      playBtn.textContent = 'Pause Track';
      playBtn.classList.add('playing');
    } else {
      playBtn.textContent = 'Play Track';
      playBtn.classList.remove('playing');
    }
  }

  // ---------- VIDEO LOGIC ----------
  if (video) {
    // ----- Auto‑play when visible (IntersectionObserver) -----
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          video.play().catch(err => {
            console.warn('Video autoplay failed:', err);
          });
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.6 }); // 60% visible → play

    observer.observe(video);

    // ----- Coordinate music with video events -----
    // When video starts playing (either by observer or manually)
    video.addEventListener('play', () => {
      if (audio && !audio.paused) {
        // Remember that music was playing
        musicWasPlayingBeforeVideo = true;
        audio.pause();
      }
    });

    // When video pauses (scrolls out, ends, or user pauses)
    video.addEventListener('pause', () => {
      if (audio && musicWasPlayingBeforeVideo) {
        // Resume only if the music was playing before video started
        audio.play().catch(err => console.warn('Could not resume audio:', err));
        musicWasPlayingBeforeVideo = false; // reset flag
      }
    });
  }

});