/* ==========================================
   main.js – Birthday Page Interactivity
   Handles: Audio player, optional video auto‑play
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ---------- AUDIO PLAYER ----------
  const audio = document.getElementById('bg-music');
  const playBtn = document.getElementById('play-btn');

  if (audio && playBtn) {
    // Set initial button state (assuming audio starts paused)
    updateButtonState(false);

    playBtn.addEventListener('click', () => {
      if (audio.paused) {
        // Play the audio
        audio.play().then(() => {
          updateButtonState(true);
        }).catch(err => {
          // Autoplay might be blocked – user interaction will fix it
          console.warn('Audio play failed:', err);
        });
      } else {
        // Pause the audio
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

 

  
  const video = document.querySelector('.birthday-video');

  if (video) {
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
  }


});