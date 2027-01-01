# VIPs of Atlanta Soccer

**[vipsofatlantasoccer.com](https://VIPsofAtlantaSoccer.com)**

Celebrating the Very Important People of Atlanta's soccer history: profiles, stats, and stories of the players, staff, and supporters who made Atlanta soccer what it is.

This repository holds the source for the website. It is a [Jekyll](https://jekyllrb.com/) site hosted on [GitHub Pages](https://pages.github.com/), originally built, but heavily modified, on the [Feeling Responsive](https://github.com/Phlow/feeling-responsive) theme.

## What's where

| Folder | Contents |
| --- | --- |
| `_content_articles/` | Articles, organized by year |
| `_content_match_days/` | Match day coverage |
| `content_assets/` | Images for each article, in a folder named after the article |
| `_data/` | Site data: players, teams, opponents, navigation, timeline, and more |
| `pages/` | Standalone pages such as the timeline, search, and "Where Are They Now" |
| `_template articles/` | Starting templates for new articles, pages, and galleries |
| `_drafts/` | Work in progress that isn't published yet |
| `.github/workflows/` | Site deployment and discussion-comment moderation |

## Previewing locally

You need Ruby (see `.ruby-version`) and Bundler.

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

## Publishing

Pushing to `main` publishes the site automatically via the **Deploy GitHub Pages** workflow.

## License

**Site code** — MIT License. See [LICENSE](LICENSE).

```
Copyright (c) 2025 VIPs of Atlanta Soccer
Copyright (c) 2014 Moritz »mo.« Sauer // Phlow.de
```

**Articles, photos, and other content** — All rights reserved; do not republish without permission. Some images belong to teams and other sources and are used here with their permission.

```
Copyright (c) 2025 VIPs of Atlanta Soccer, except where noted
```

