// The page works without this: it puts the visitor's own system first and lets the water move.
const ua = navigator.userAgent
const mobile = /Android|iPhone|iPad|Mobile/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1)
const mine = mobile ? null : /Windows/.test(ua) ? "windows" : /Mac/.test(ua) ? "mac" : /Linux|X11/.test(ua) ? (/aarch64|arm64/.test(ua) ? "linux-arm" : "linux") : null

if (mine) {
  const own = document.getElementById("get-" + mine)
  own.classList.add("mine")
  own.querySelector("b").textContent = own.dataset.say
  own.parentNode.prepend(own)
  const way = document.getElementById("start-" + mine.replace("-arm", ""))
  way.parentNode.prepend(way)
}
if (mobile) document.documentElement.classList.add("mobile")

const send = document.getElementById("send")
send.addEventListener("click", async () => {
  const link = { title: "Jahannam Realm", url: location.href.split("#")[0] }
  try {
    if (navigator.share) await navigator.share(link)
    else { await navigator.clipboard.writeText(link.url); send.textContent = "Link copied" }
  } catch (e) { if (e.name !== "AbortError") send.textContent = link.url }
})

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData
if (!mobile && !calm && innerWidth > 700) {
  const door = document.querySelector(".door"), film = document.createElement("video"), still = document.getElementById("still")
  Object.assign(film, { muted: true, loop: true, playsInline: true, src: "pictures/door.mp4", className: "scene film" })
  film.setAttribute("aria-hidden", "true")
  film.addEventListener("playing", () => { film.classList.add("on"); still.hidden = false }, { once: true })
  door.querySelector(".scene").after(film)
  film.play().catch(() => film.remove())
  still.addEventListener("click", () => {
    if (film.paused) film.play(); else film.pause()
    still.textContent = film.paused ? "Let it move" : "Hold still"
  })
}
