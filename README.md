# carefreeartist.github.io

Interactive portfolio for a video editor and content creator. It's a static site (HTML, CSS and vanilla JS) with no build step, so GitHub Pages serves it as-is.

## Updating your content

**Everything you'll want to change lives in [`assets/js/content.js`](assets/js/content.js).** Open it on GitHub, click the pencil icon, edit, and commit. The site updates within a minute.

| What | Where in `content.js` |
| --- | --- |
| Name, handle, rotating roles, tagline | `name`, `handle`, `roles`, `tagline` |
| Showreel | `showreel.youtube`: paste a YouTube link or ID |
| Landscape projects | `work`: one block per video |
| Shorts / Reels / TikToks | `shorts` |
| Your story (the scrubbable timeline) | `about`, `timeline` |
| Editing software (keycaps) | `tools` |
| Services and process | `services`, `process` |
| Contact details and socials | `email`, `phone`, `socials` |
| Photo | `portrait`: add `assets/img/me.jpg` and set it here |
| Colour-grade demo frame | `gradeImage`: a still from your own footage |

### Adding a video

```js
{
  title: "My Video",
  subtitle: "Travel film",
  category: "YouTube",          // must match one of `filters`
  year: 2026,
  youtube: "https://youtu.be/XXXXXXXXXXX",
  role: "Shooter · Editor",
  duration: "08:12",
  tools: ["Premiere Pro"],
  description: "One or two lines about the edit.",
},
```

The thumbnail and the embedded player come from the YouTube ID automatically. Without a video, the card shows a generated poster and still opens the details panel. Use `vimeo: "123456789"` for Vimeo, or `video: "assets/video/clip.mp4"` for your own file.

### Before you share the site

1. Replace the sample projects, shorts, stats and timeline with your real ones.
2. Update the social links (they currently point to the platforms' home pages).
3. Set `draft: false` at the top of `content.js` to remove the "Draft cut · sample content" watermark.

### Contact form

By default the form opens the visitor's email app with their message pre-filled. To receive messages directly instead, create a free form at [formspree.io](https://formspree.io) and paste its endpoint into `formEndpoint`.

## Preview locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Structure

```
index.html            page structure
assets/css/style.css  all styles
assets/js/content.js  ← your content
assets/js/main.js     interactions (cursor, timeline, filters, modal…)
assets/img/           logo, favicons, social preview image
404.html              "lost footage" page
*.html (old pages)    redirect to the matching section of the new page
```
