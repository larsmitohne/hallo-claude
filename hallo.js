const dein_name = "Lars"   // hier deinen Namen eintragen

const jetzt = new Date()
const stunden = jetzt.getHours().toString().padStart(2, "0")
const minuten = jetzt.getMinutes().toString().padStart(2, "0")

const sprueche = [
  "Disziplin schlägt Talent — jeden Tag.",
  "Du musst nicht jeden Tag groß sein. Aber jeden Tag besser.",
  "Action beats perfect.",
  "Aufstehen ist die halbe Miete.",
  "Heute ist der Tag.",
  "Der Frosch bringt Regen, Zwei Frösche segen",
"Rote Tomaten schmecken besser als Rote Zitronen",
"Der frühe Vogel fängt den Wurm."

]
const spruch = sprueche[Math.floor(Math.random() * sprueche.length)]

console.log(`Hallo, ${dein_name}! 🎉`)
console.log(`Es ist gerade ${stunden}:${minuten} Uhr.`)
console.log(`Spruch des Tages: ${spruch}`)
console.log(`Viel Erfolg beim Coden! 💻`)
console.log("Heute ist der " + jetzt.toLocaleDateString("de-DE"))
console.log(`2000-34`)
