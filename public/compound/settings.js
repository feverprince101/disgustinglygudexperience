// ======================================================================
//  THE COMPOUND · SETTINGS
//  Change prices, the card pack and the artwork descriptions here.
//  Only edit the text between quotes and the numbers.
// ======================================================================
window.COMPOUND_SETTINGS = {
  currency: 'Br',

  // Set to false once the prices below are your real prices
  // (this removes the "prices are placeholders" note in the shop).
  pricesArePlaceholders: true,

  // print = price of the print alone, frame = extra cost when framed
  sizes: [
    { id: 'A5', mm: '148 × 210 mm', print: 500,  frame: 2000 },
    { id: 'A4', mm: '210 × 297 mm', print: 900,  frame: 2500 },
    { id: 'A3', mm: '297 × 420 mm', print: 1600, frame: 3200 },
    { id: 'A2', mm: '420 × 594 mm', print: 2800, frame: 4000 },
    { id: 'A1', mm: '594 × 841 mm', print: 4500, frame: 5000 },
  ],

  cardPack: { title: 'Mini card pack', sub: 'All 18 illustrations as small A6 cards', price: 1200 },

  // Titles of the 18 original works (from the Google Sheet)
  titles: {
    "work-1": "Is this peace or a piece? I cant tell..",
    "work-2": "Two Player",
    "work-3": "Videobet",
    "work-4": "I would die for gossip 2 /ለወሬ እሞታለው 2/",
    "work-5": "I would die for gossip 1 /ለወሬ እሞታለው 1/",
    "work-6": "Dire Dawa case",
    "work-7": "Kurs Time!",
    "work-8": "White Crown",
    "work-9": "Blue Study",
    "work-10": "Self, Framed",
    "sketch-1": "Shadow Study I",
    "sketch-2": "Shadow Study II",
    "sketch-3": "Piano Page",
    "sketch-4": "Spike Head",
    "sketch-5": "Gallery Wall",
    "sketch-6": "Red Room",
    "sketch-7": "Can I Say Something?",
    "sketch-8": "Living Room Shrine",
  },

  // A short story for each artwork, shown when a visitor opens it (from the Google Sheet).
  // Leave "" empty to show nothing.
  descriptions: {
    "work-1": "Sometimes I wonder if peace is something we find or something we create for ourselves. I imagine sitting here, surrounded by familiar things, letting music take me somewhere else. Maybe it's nostalgia, maybe it's loneliness, or maybe I'm just enjoying a moment where nothing needs to make sense. I can't quite tell the difference between having peace and having a piece of it.",
    "work-2": "I miss the kind of friendships where doing absolutely nothing together feels like doing everything. No big plans, no serious conversations, just two controllers, one screen, and hours disappearing without us noticing. I think about how something as simple as a video game can bring people closer. Maybe growing up is just realizing that these little moments were the actual game.",
    "work-3": "I find it interesting how people gather around the possibility of something happening. Everyone comes with their own expectations, calculations, and little dreams. I wonder what goes through their minds while they wait. Maybe it's about winning, maybe it's about hope, or maybe it's simply having somewhere to belong for a little while. There's something fascinating about finding so many different stories in one place.",
    "work-4": "I don't think gossip is always about talking behind someone's back. Sometimes it's just how we connect, how we share our observations, and how we make ordinary days more interesting. I love those conversations that start with one small detail and somehow turn into an entire investigation. Tell me everything. I promise I'm listening.",
    "work-5": "There's something special about whispering a story to someone who already knows exactly how to react. I think women have mastered the art of communicating entire paragraphs through one look. Sometimes the best part isn't even the story itself, but the person you're sharing it with. Some secrets are simply too good to keep to yourself.",
    "work-6": "I keep thinking about the character of places and how much of their identity lives in the everyday. The streets, the buildings, the movement, and the little things people pass by without noticing. I wanted to hold on to a piece of Dire Dawa as I see it, with its own rhythm and personality. There's beauty in the ordinary, especially when you take the time to look.",
    "work-7": "I sometimes feel like the best moments happen when nobody is trying to make anything special happen. Just sitting down, sharing a kurs, talking about whatever comes to mind, and letting time pass. I think there's a certain beauty in these familiar rituals. Maybe happiness doesn't always need an occasion. Sometimes all it needs is good company and something to share.",
    "work-8": "I often find myself drawn to faces. I wonder about the lives behind them, the things they've experienced, and the stories they might never tell. There's something beautiful about white hair, not just as a sign of age but as something that carries its own character. I wanted to capture that quiet presence, the kind that doesn't need to demand attention to be noticed.",
    "work-9": "I find myself drawn to blue, and I sometimes wonder how much a colour can change the way we see a person. I wanted to explore a face through a different mood, letting the colour do some of the talking. Maybe it's about identity, maybe it's about how we see ourselves, why so blue?.",
    "work-10": "I think we're always trying to understand ourselves, sometimes through the way we look and sometimes through the way others see us. I wanted to play with the idea of being both the subject and the observer. There's something strange about looking at yourself from the outside, as if you're meeting someone you already know but don't completely understand. Maybe a portrait is never just a picture of a person; maybe it's also a little conversation with yourself.",
    "sketch-1": "Sometimes I don't want to think too much about what I'm drawing. I just want to follow a feeling, exaggerate a feature, play with colours, and see where it takes me. I find myself drawn to faces and the personalities they carry. This one feels bold, a little mysterious, and maybe a little too confident. I like that.",
    "sketch-2": "My sketchbook is where I allow myself to be inconsistent. One moment I'm interested in patterns, the next I'm drawing flowers, windows, or something I can't quite explain. I don't always know what I'm looking for when I start. I just collect things that catch my attention and let them exist together. Maybe that's how ideas begin.",
    "sketch-3": "I keep coming back to the piano. There's something about its shape that feels almost architectural, but at the same time, it carries so much emotion. I find myself imagining the people around it, the music, the movement, and everything that happens beyond the instrument itself. I don't know if I'm drawing music or simply trying to understand what it feels like.",
    "sketch-4": "A character study that refuses to blend into the background. An exaggerated spiky hairstyle, sharp features, and a bold expression give the figure an almost rebellious personality. The loose blue strokes above him add movement and contrast, turning a simple portrait into an exploration of attitude, character, and unconventional beauty.",
    "sketch-5": "A gallery without walls, where ideas, characters, and unfinished thoughts compete for attention. Faces, silhouettes, figures, and abstract forms occupy the same space, creating a miniature exhibition of the artist's imagination. Each drawing feels like a different world, yet together they reveal the beauty of experimentation and the freedom of making without a fixed destination.",
    "sketch-6": "A face appears from the foreground of a vivid red world, its textured features almost blending into the surrounding colours. In the background, a quiet domestic scene unfolds through a window, creating a contrast between the intimacy of everyday life and the expressive intensity of the portrait. A composition that plays with perspective, observation, and the strange stories hidden inside ordinary spaces.",
    "sketch-7": "A visual interruption filled with colour, faces, symbols, and restless marks. At its centre, an expressive face seems to emerge from a conversation that has yet to find its words. The surrounding handwritten fragments and layered colours give the piece the energy of an unfiltered thought — messy, emotional, and impossible to ignore. Sometimes the urge to express something comes before knowing exactly what to say.",
    "sketch-8": "My shrine no need to say more.",
  },
};
