# Tsacdop website

Static site for [Tsacdop](https://github.com/tsacdop/tsacdop). The HTML, CSS, JavaScript, fonts and media ship directly from this directory. There is no build step.

## Local preview

Run `npx serve .` and open the local URL it prints.

## Updating the site

- The header reads `stargazers_count` from the [public repository API](https://api.github.com/repos/tsacdop/tsacdop) and caches successful responses for one hour. It keeps the last value on failure. The initial count and date in `index.html` are a fallback for first visits offline or without JavaScript.
- The Download APK button follows [the latest GitHub release](https://github.com/tsacdop/tsacdop/releases/latest). F-Droid manages updates through its own client.
- The changelog is static so release notes are available even when the API is unreachable. For a new release, update the badge and prepend a dated entry in `index.html` using the [release notes](https://github.com/tsacdop/tsacdop/releases) and [upstream changelog](https://github.com/tsacdop/tsacdop/blob/main/CHANGELOG.md). Keep the newest entry open.

## Assets

- [DM Sans](assets/fonts/OFL.txt) is served locally under the SIL Open Font License.
- [F-Droid icon](https://f-droid.org/assets/fdroid-logo.svg) is from F-Droid.
- [Home screen](assets/tsacdop-home.webp) captured on a Pixel 9 running Tsacdop v1.0.4 and saved as lossless WebP.
