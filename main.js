// Countdown Timer Logic
function startCountdown(durationMinutes, display) {
  let timer = durationMinutes * 60;
  
  // Try to load state from localStorage to maintain countdown consistency on refresh
  const savedEndTime = localStorage.getItem('countdownEndTime');
  if (savedEndTime) {
    const remaining = Math.floor((parseInt(savedEndTime) - Date.now()) / 1000);
    if (remaining > 0) {
      timer = remaining;
    } else {
      // Refresh the timer if 0
      localStorage.setItem('countdownEndTime', Date.now() + timer * 1000);
    }
  } else {
    localStorage.setItem('countdownEndTime', Date.now() + timer * 1000);
  }

  const intervalId = setInterval(function () {
    let minutes = parseInt(timer / 60, 10);
    let seconds = parseInt(timer % 60, 10);

    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    display.textContent = minutes + ":" + seconds;

    if (--timer < 0) {
      clearInterval(intervalId);
      display.textContent = "00:00";
      // Optional: change text to highlight urgency past deadline
    }
  }, 1000);
}

// Reveal Elements on Scroll
function reveal() {
  const reveals = document.querySelectorAll(".reveal, .reveal-right, .reveal-up");

  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    const elementVisible = 100;

    if (elementTop < windowHeight - elementVisible) {
      reveals[i].classList.add("active");
    }
  }
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  // Setup Countdown
  const countdownDisplay = document.querySelector('#countdown');
  if(countdownDisplay) {
     startCountdown(15, countdownDisplay); // 15 minutes urgency
  }

  // Initial reveal check
  reveal();
  
  // Throttle scroll listener for performance
  let isScrolling = false;
  window.addEventListener("scroll", () => {
    if (!isScrolling) {
      window.requestAnimationFrame(() => {
        reveal();
        isScrolling = false;
      });
      isScrolling = true;
    }
  });

  // Smooth scroll to anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});
