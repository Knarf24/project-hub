// The painted treehouse: moves the picture to the floor being read, runs the
// lift (the floor menu) and brings the train in at the front door.
(() => {
  const tree = document.getElementById("tree");
  const lift = document.getElementById("lift");
  const train = document.getElementById("train");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const phone = matchMedia("(max-width: 860px)");
  const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
  const smooth = t => t * t * (3 - 2 * t);
  let floors = [];
  let queued = false;
  let shown = -1;

  function collect() {
    floors = [...document.querySelectorAll("[data-floor]")];
    lift.innerHTML = "";
    floors.forEach(el => {
      const a = document.createElement("a");
      a.href = `#${el.id}`;
      a.textContent = el.id === "top" ? "Top" : el.id === "door" ? "Front door" : el.querySelector("h2").textContent;
      lift.append(a);
    });
    draw();
  }

  function draw() {
    queued = false;
    const vh = innerHeight, vw = innerWidth;
    // The next floor slides in while its top edge crosses the middle of the screen.
    let at = floors.length ? Number(floors[0].dataset.floor) : 0, current = 0;
    floors.forEach((el, i) => {
      if (!i) return;
      const top = el.getBoundingClientRect().top;
      const t = smooth(clamp((vh * 0.85 - top) / (vh * 0.6)));
      at += (Number(el.dataset.floor) - at) * t;
      if (top < vh * 0.45) current = i;
    });
    if (scrollY + vh >= document.documentElement.scrollHeight - 2) current = floors.length - 1;

    const width = phone.matches ? Math.max(vw * 1.25, vh * 0.62) : Math.max(vw * 0.62, vh * 0.72);
    const height = width * 2;
    const x = phone.matches ? vw / 2 - width * 0.46 : vw * 0.76 - width * 0.46;
    const y = clamp(vh * 0.5 - at * height, vh - height, 0);
    tree.style.width = `${width}px`;
    tree.style.height = `${height}px`;
    tree.style.transform = `translate3d(${x}px,${y}px,0)`;

    if (current !== shown || !lift.querySelector("[aria-current]")) {
      shown = current;
      [...lift.children].forEach((a, i) => {
        if (i !== current) return a.removeAttribute("aria-current");
        a.setAttribute("aria-current", "true");
        // On a phone the lift is a strip that scrolls sideways.
        lift.scrollLeft = a.offsetLeft - (lift.clientWidth - a.offsetWidth) / 2;
      });
    }

    const door = floors[floors.length - 1];
    if (door && door.id === "door") {
      const seen = still.matches ? 1 : clamp((vh - door.getBoundingClientRect().top) / (vh * 0.95));
      train.style.transform = `translate3d(${(smooth(seen) - 1) * 110}%,0,0)`;
    }
  }

  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  addEventListener("load", queue);
  still.addEventListener("change", queue);
  document.addEventListener("shelves:changed", collect);
  collect();
})();
