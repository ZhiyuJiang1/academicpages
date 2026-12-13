# Zhiyu Jiang Academic Website

[Live website](https://zhiyujiang1.github.io/academicpages/) · Jekyll and Academic Pages on GitHub Pages

| Path | What to edit |
| --- | --- |
| `_config.yml` | Site URL, author profile, and publication categories |
| `_pages/` | Homepage metadata (`about.md`, `ja/index.md`, `zh/index.md`), CV, links, and section index pages |
| `_data/i18n/{en,ja,zh}.yml` | Homepage biography, labels, research descriptions and image alt text |
| `_data/languages.yml`, `_data/research.yml` | Homepage routes and shared research images |
| `_data/navigation.yml` | Main navigation and localized labels |
| `_data/news.yml` | News in newest-first order. The three homepages show the latest three entries. Optional `summary_ja` and `summary_zh` fall back to `summary`. |
| `_publications/` | One Markdown file per paper. Use `preprints` or `manuscripts` as the category. |
| `_talks/`, `_awards/`, `_teaching/` | Individual talks, awards, and teaching records |
| `_layouts/`, `_includes/` | Page templates and shared markup |
| `_sass/`, `assets/css/main.scss` | Styles and the Sass entry point |
| `assets/js/` | JavaScript for the site, including the theme switcher |
| `images/`, `files/` | Site images and optional public downloads |

Keep existing front-matter `permalink` values when renaming source files so that
published URLs keep working. Add a new `files/` directory when the site needs
its first downloadable attachment.

GitHub Pages builds the site from `master`. The deployed site loads the checked-in
`assets/js/main.min.js`. To regenerate it after editing a source used by the
bundle, run `npm install` and `npm run build:js`.
