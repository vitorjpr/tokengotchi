# Tokengotchi landing page

Independent, dependency-free static site. The Electron build and root dependencies are unchanged.

From this directory:

- `npm test`: check locale negotiation, download selection, and the built pages.
- `npm run build`: write the public files into `site/dist/` (requires Node.js).
- `npm run dev`: build, then preview at http://127.0.0.1:4173.

Production at `tokengotchi.app` is Cloudflare Worker `tokengotchi` with static assets. Its Git integration builds `main` from the `site` root with `npm run build` and deploys `dist` using Wrangler. Set the build watch path to `site/*`, not the literal `site/`, so a change inside the directory triggers a build. The GitHub Site workflow tests and builds but does not publish. Verify both locale pages and the download manifest on the custom domain after deploying.

If a merge to `main` has no Cloudflare build, check the GitHub App installation's repository access before retrying. Select this public landing repository explicitly and keep the private app repository out of the installation. GitHub Actions passing does not confirm a production deployment.

## Locales

The landing is one page in two static trees:

- `dist/en/index.html` → `https://tokengotchi.app/en/`
- `dist/pt/index.html` → `https://tokengotchi.app/pt/`

`styles.css`, `app.js`, `assets/`, and `downloads.json` are shared from the site root. There is no pricing, blog, or account page.

`/` redirects to `/pt/` when the preferred language is `pt*` (for example `pt-BR`), and to `/en/` otherwise. A `tokengotchi_locale` cookie (`en` or `pt`, one year, `Path=/`, `SameSite=Lax`) wins over `Accept-Language`. The header language switcher swaps `/en/` and `/pt/`. It keeps a hash only while that section is on screen (or while the page is still moving toward a hash the reader just followed). From the top of the page, including when a leftover `#download` is still in the URL, the other language opens at the top. Each locale page sets the cookie, so opening a language directly becomes the next preference.

That root redirect is the only server step. `site/functions/index.js` is a Cloudflare Pages Function. Pages reads it from the `site` project root; it is not copied into `dist`. It exists because a static file cannot see `Accept-Language`. The response is `302`, `Vary: Accept-Language, Cookie`, and `Cache-Control: private, no-store`.

`dist/index.html` handles the redirect in production, where Workers deploys only `dist`, and serves as the fallback on local static hosts or Pages projects without the function. It uses the cookie, then `navigator.language`, and links to both languages if JavaScript is off. `dist/_redirects` adds trailing slashes for `/en` and `/pt`.

SEO on each locale page: `html lang`, a canonical URL, `hreflang` for `en`, `pt`, and `x-default` (`/en/`), and translated title, description, and Open Graph tags.

## Public downloads

`downloads.json` is the only download manifest. The page reads it at `/downloads.json` and renders an `https:` URL only. Empty arrays, a failed fetch, or a URL that is not public HTTPS show a coming-soon line in the active language. Hash values are not printed. When every asset URL shares one GitHub release, the page links to that release's `SHA256SUMS` file (`<release base>/SHA256SUMS`). If the base cannot be derived, the link is omitted. Do not add placeholder hashes.

Download URLs must be public GitHub release asset URLs (`https://github.com/vitorjpr/tokengotchi/releases/download/<tag>/<file>`), with no tokens, no query strings, and no private or pre-signed release URLs.

The example below is the shape only. `<tag>` and `<version>` are placeholders. Copy real HTTPS URLs from the published release into `downloads.json`; that file is the source of truth.

```json
{
  "macos": [
    { "label": "macOS · Apple Silicon", "url": "https://github.com/vitorjpr/tokengotchi/releases/download/<tag>/Tokengotchi-<version>-arm64.dmg", "arch": "arm64", "secondary": { "url": "https://github.com/vitorjpr/tokengotchi/releases/download/<tag>/Tokengotchi-<version>-arm64-mac.zip" } },
    { "label": "macOS · Intel", "url": "https://github.com/vitorjpr/tokengotchi/releases/download/<tag>/Tokengotchi-<version>-x64.dmg", "arch": "x64", "secondary": { "url": "https://github.com/vitorjpr/tokengotchi/releases/download/<tag>/Tokengotchi-<version>-x64-mac.zip" } }
  ],
  "windows": [
    { "label": "Windows · x64 (zip)", "url": "https://github.com/vitorjpr/tokengotchi/releases/download/<tag>/Tokengotchi-<version>-win.zip", "arch": "x64" },
    { "label": "Windows · arm64 (zip)", "url": "https://github.com/vitorjpr/tokengotchi/releases/download/<tag>/Tokengotchi-<version>-arm64-win.zip", "arch": "arm64" }
  ],
  "linux": [
    { "label": "Debian (x64)", "url": "https://github.com/vitorjpr/tokengotchi/releases/download/<tag>/tokengotchi_<version>_amd64.deb", "arch": "x64" },
    { "label": "Debian (arm64)", "url": "https://github.com/vitorjpr/tokengotchi/releases/download/<tag>/tokengotchi_<version>_arm64.deb", "arch": "arm64" }
  ]
}
```

`macos`, `windows`, and `linux` are arrays. They may be empty. Each entry needs `label` and `url`. `arch` is optional:

| `arch` | Means |
| --- | --- |
| omitted, `universal`, or `any` | A build for anyone on that OS. The hero uses it when no per-arch file matches. |
| `x64` (also `amd64`, `x86_64`, `intel`) | 64-bit Intel/AMD |
| `arm64` (also `aarch64`, `arm`, `apple`, `apple-silicon`) | ARM, including Apple Silicon |

Every labeled file for an OS stays on screen. Detecting a CPU highlights that architecture and points the hero button at it. It does not hide the other files. A phone, iPad, or anything else `detectDesktopOs` leaves unclassified gets "Get it on your computer" (copy or share the link) instead of a `.dmg` or `.zip` button. The files stay one click away under "Other systems and files".

`size` (bytes) on an entry and a top-level `released` (`YYYY-MM-DD`) are optional. The page prints a size as decimal megabytes (bytes / 1e6, labelled MB) and the date only when they are present, so a release that writes the older shape still builds. Do not invent either value. The version label is the shared release tag from `githubReleaseBase`, not fetched from the GitHub API. The page does not link to release notes.

Labels stay language-neutral. The page supplies the verb: `Download {label}` / `Baixar {label}`.

`downloads.json` is the source of truth for the live files and version. It points at the latest published GitHub release. Do not invent URLs for an unpublished release, and do not copy a version number out of this README. Files are per-arch: list each HTTPS URL with `arch` and drop any universal entry. The page lists macOS Apple Silicon and Intel `.dmg` files (ad-hoc signed, not notarized). A matching macOS `.zip` is an optional `secondary` link on that same entry, not a second card and not the hero target. Windows is a `.zip` for x64 and arm64: extract it and run the app. There is no Windows installer in the manifest unless a published release actually ships one. Linux is a `.deb` for amd64 and arm64. Add a Windows Setup `.exe`, a Linux AppImage, or an `.rpm` only when a published release actually carries them. Homebrew stays off the page until a tap exists. An unknown CPU on Windows or Linux leaves every file for that OS visible at equal weight: no primary button and no Detected badge. An unknown CPU on macOS recommends the Apple Silicon `.dmg` by `preferredArchWhenUnknown` in `downloads-logic.mjs`, not by the order of files in `downloads.json`. Intel stays the second option, labelled Intel in English and Portuguese, with the hint "Not sure? Apple menu > About This Mac" (Portuguese: "Não tem certeza? Menu Apple > Sobre este Mac"). The hero opens `#download` in that case so the hint and the Intel option are on screen before a file is chosen; a detected architecture still badges that file and points the hero at it. `secondary.size`, like `size`, is the byte count from the release API when you have it.

## Artwork

The PNGs in `assets/` are transparent renders of `src/renderer/sprite.js`, drawn the same way as `scripts/make-sprites.js` but with no screen background, so they do not sit in dark squares. `scripts/make-sprites.js` itself still writes the opaque README sprites under `docs/sprites/`. `estagio-dragao-ancestral.png` stays at its previous path so older social-card URLs keep resolving. The page's own `og:image` is `assets/og.png`. The headline face is the self-hosted Pixelify Sans subset (`assets/PixelifySans-subset.woff2`) under the SIL OFL (`assets/OFL-PixelifySans.txt`). Body text uses the system sans. The page does not request Google Fonts or any other third party.
