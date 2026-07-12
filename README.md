# portfolio

my personal site — https://shashwat-divyansh.github.io/portfolio/

Started as one messy `index.html` with everything inline. Finally split it into `index.html` / `styles.css` / `script.js` because editing one 600-line file every time I wanted to change a color was getting old.

## why it looks like this

I build full-stack stuff (MERN) and mess around with computer vision on the side — my Nudge project tracks body landmarks and shows a confidence score for how sure it is about what it's looking at. Liked that idea enough to steal it for the site itself: the cursor is a small reticle instead of an arrow, there's a coordinate readout that follows it around, and the project cards have corner brackets like a bounding box. The whole thing is styled like it's detecting things instead of just being a website.

Dark background, one accent color, and the tech-stack marquee reads like a detection log instead of a normal skills list.

## stack

HTML, CSS, and vanilla JS. The only outside dependency is GSAP, loaded from a CDN, for the scroll animations and the word-by-word headline reveal. Didn't see the point of dragging in React or a bundler for a static site that's five sections long.

The GitHub section isn't hardcoded — it hits the GitHub API on page load and pulls my actual repos (minus this one, since listing your own portfolio as a "project" felt weird).

## running it locally

No build step. Clone it and open `index.html` in a browser. If you want the GitHub API call to behave with CORS, run a local server instead of opening the file directly:

```
python3 -m http.server
```

then go to `localhost:8000`.

## what's in here

- `index.html` — structure and content
- `styles.css` — all the styling, custom properties at the top if you want to reskin it
- `script.js` — cursor/reticle behavior, scroll animations, the live GitHub fetch


---

Built by Shashwat Divyansh. B.Tech CSE, GL Bajaj Institute of Technology and Management, 2027.
