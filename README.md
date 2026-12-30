# annathan_site

Andrew Nathan's personal website. Plain HTML, one CSS file, one JS file. No build step.

This repo is public. Never commit resumes, LinkedIn exports or client material.

## Add a post

1. Open `knowledge.html` and find `<div id="feed">`.
2. Copy the whole `<article class="post">` block inside it.
3. Paste the copy under the "Paste new posts" comment.
4. Change these parts:
   - `id`, such as `post-2027-01-05`. Every id must be unique.
   - `data-topic`. The filter button appears by itself.
   - The heading, the date and the topic line.
   - The text in `post-body`, with one `<p>` per paragraph.
   - The LinkedIn link.
5. To add an image, remove its metadata and save it in `images/`. Then put this above `post-body`:
   `<img src="images/name.jpg" alt="Describe the image" width="1080" height="634">`
6. In `index.html`, copy a `<article class="card">` block under "Latest posts". Keep the newest three. Link each card to `knowledge.html#` plus the post id.

To feature a post, move its block into `<div id="featured">`.

## Add an impact entry

1. Open `impact.html` and find the "Paste new roles" comment.
2. Copy an `<article class="role">` block and paste it under the comment.
3. Change the title, employer and dates. Then fill in the problem, what you owned and what changed.
4. Use numbers you can prove. Leave out client names.

## Change the web address

Replace `/annathan_site/` in `404.html`, and the full address in each page's `og:` tags.
