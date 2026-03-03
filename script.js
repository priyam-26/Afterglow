let lastTime = 0;

document.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastTime < 20) return; // throttle
    lastTime = now;

    const trail = document.createElement("div");
    trail.className = "trail";
    trail.style.top = e.pageY + "px";
    trail.style.left = e.pageX + "px";
    document.body.appendChild(trail);

    setTimeout(() => {
        trail.remove();
    }, 800);
});