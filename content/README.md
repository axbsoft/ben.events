# The content of the site

What the team changes most often lives here, as data, and is edited on the admin page of the site:
**www.ben.events/admin**.

| File | What it holds | Shown on |
|---|---|---|
| `projects.json` | the portfolio: each project, its photos and facts; the kinds of events and the places | home page, /projects, each project's page, the pages of the cities and the events |
| `blog/<id>.json` | one article of the blog each | /blog, each article |
| `voices.json` | key figures and client quotes | home page (before the contact form), /agency |
| `clients.json` | the clients whose logos move in a line under the first picture: `["file in assets/img/clients", "name"]` each. Not on the admin page: add the logo file, add its line here | home page |
| `careers.json` | the positions of the careers page; an open one gets its own page and a job posting for Google | /careers, /careers/<id> (and /fr/carrieres) |

Each save on the admin page is a commit to this repository, signed with the name of the person who made it.
Vercel then builds the site again (`node tools/site/build.mjs && node tools/site/dist.mjs`, set in `vercel.json`) and puts it online,
about a minute later. A project or an article marked **draft** stays off the site.

Applications (a position, a spontaneous application, or “Work with us”: hostesses, technicians, crew) arrive like the
enquiries of the contact form, at the same webhook (`CONTACT_WEBHOOK_URL`), with a type such as “Application — <position>”
or “Work with us — <roles>”. To receive them somewhere else, set `CAREERS_WEBHOOK_URL` in Vercel (see `api/apply.js`).

These files are not published: Vercel builds the site and publishes only `dist/` (`tools/site/dist.mjs`),
without `content/`, `tools/` or `api/`. Anyone who can read this repository can read them, drafts included:
keep the repository private.

## Setting up the admin

In the Vercel project of the site, **Settings → Environment Variables**, then a new deployment:

- `ADMIN_USERS`: who may sign in, one person per line (or separated by `;`), as `Name:password`.
  Every password needs at least 12 characters. Remove a line to remove a person.
  Or the names only (`Sara; Youssef`), with one password for all of them in a variable `Password`.
- `GITHUB_TOKEN`: a GitHub *fine-grained personal access token* for this repository only, with the
  permission **Contents: Read and write**.

Changing either one signs everyone out.

## What the admin does not change

The texts of the home page, the services, the kinds of events, the cities and the agency page are in code
(`index.html`, `assets/js/i18n.js`, `assets/js/services.js`, `tools/site/events.mjs`, `tools/site/pages.mjs`).
Photos uploaded on the admin page are resized and compressed in the browser and written to
`assets/img/projects/<id>/` and `assets/img/blog/`, with their lighter copies (`assets/img/_w/`) and
their link previews (`assets/img/og/`).
