const roll = new Audio('../sound/roll.mp3');
roll.volume = 0.7
window.addEventListener("keydown", (event) => {
  if (bgm.paused) {
    bgm.play()
  }
  switch (event.key) {
    case "w":
      keys.w.pressed = true;
      player.jump();
      break;
    case "a":
      keys.a.pressed = true;
      break;
    case "d":
      keys.d.pressed = true;
      break;
    case " ":
      player.roll();
      roll.play();
      roll.currentTime = 0;
      break;
  }
});

window.addEventListener("keyup", (event) => {
  switch (event.key) {
    case "a":
      keys.a.pressed = false;
      break;
    case "d":
      keys.d.pressed = false;
      break;
  }
});

// On return to game's tab, ensure delta time is reset
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    lastTime = performance.now();
  }
});

function onPlayerGrounded() {
  isGrounded = true;
  jump = 0;
}
