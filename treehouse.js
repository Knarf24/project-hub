// The way around the treehouse: room links in the top bar and on the painting,
// the marker for the room being read, and the train at the front door.
(() => {
  const nav = document.getElementById("room-nav");
  const map = document.getElementById("map");
  const door = document.getElementById("door");
  const train = document.getElementById("train");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let rooms = [];
  let queued = false;

  function link(room) {
    const a = document.createElement("a");
    a.href = `#${room.id}`;
    a.textContent = room.querySelector("h2").textContent;
    return a;
  }

  function collect() {
    rooms = [...document.querySelectorAll(".room")];
    nav.replaceChildren(...rooms.map(link));
    map.replaceChildren(...rooms.map(room => {
      const a = link(room);
      a.style.top = `${Number(room.dataset.floor) * 100}%`;
      return a;
    }));
    draw();
  }

  function draw() {
    queued = false;
    const line = innerHeight * 0.4;
    const current = rooms.findLast(room => room.getBoundingClientRect().top < line);
    const reading = current && door.getBoundingClientRect().top > line ? current.id : "";
    for (const a of nav.children) {
      const here = a.hash === `#${reading}`;
      if (here === a.hasAttribute("aria-current")) continue;
      a.toggleAttribute("aria-current", here);
      if (!here) continue;
      a.setAttribute("aria-current", "true");
      // On a phone the rooms are a strip that scrolls sideways.
      nav.scrollLeft = a.offsetLeft - nav.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2;
    }

    const seen = still.matches ? 1 : Math.min(1, Math.max(0, (innerHeight - door.getBoundingClientRect().top) / door.offsetHeight));
    train.style.transform = `translate3d(${(seen * seen * (3 - 2 * seen) - 1) * 104 + 4}%,0,0)`;
  }

  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  addEventListener("load", queue);
  still.addEventListener("change", queue);
  document.addEventListener("shelves:changed", collect);
  collect();
})();
