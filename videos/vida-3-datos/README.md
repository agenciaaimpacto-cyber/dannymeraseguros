# Remotion video

<p align="center">
  <a href="https://github.com/remotion-dev/logo">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-dark.apng">
      <img alt="Animated Remotion Logo" src="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-light.gif">
    </picture>
  </a>
</p>

Welcome to your Remotion project!

## IMPORTANT — macOS 12 (Monterey) rendering workaround

This Mac runs macOS 12.7.6. Remotion 4.0.545's bundled Chrome Headless Shell
and native compositor (`@remotion/compositor-darwin-x64`) both require macOS 13+
and crash with `dyld: Symbol not found` errors on this machine — this is a hard
Remotion platform requirement, not a bug in this project (see
[remotion-dev/remotion#7027](https://github.com/remotion-dev/remotion/issues/7027)).

Two separate fixes are already applied, needed every time you render here:

1. **Chrome**: the default downloaded headless-shell (v158) won't launch. An
   older, compatible build (v127.0.6533.88) is cached at
   `node_modules/.remotion/chrome-headless-shell/...` — re-create it any time
   with `node ensure-browser.mjs 127.0.6533.88`, then always pass
   `--browser-executable="node_modules/.remotion/chrome-headless-shell/mac-x64/chrome-headless-shell-mac-x64/chrome-headless-shell"`
   to every `remotion render`/`remotion still` command.
2. **Video encoding**: the native compositor that stitches frames into an MP4
   crashes outright (no known compatible version for macOS 12). Workaround:
   render an **image sequence** instead of a video (`--sequence --image-format=png`,
   which only uses Chrome, not the compositor), then encode the PNGs yourself
   with a normal ffmpeg: `ffmpeg -framerate 30 -i out/seq/element-%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -movflags +faststart out/video.mp4`.

If this project is ever opened on a Mac running macOS 13+, none of this is
necessary — drop `--browser-executable` and render normally with
`npx remotion render`.

## Commands

**Install Dependencies**

```console
npm i --loglevel=error
```

**Start Preview**

```console
npm run dev
```

**Render video**

```console
npx remotion render
```

**Upgrade Remotion**

```console
npx remotion upgrade
```

## Docs

Get started with Remotion by reading the [fundamentals page](https://www.remotion.dev/docs/the-fundamentals).

## Help

We provide help on our [Discord server](https://discord.gg/6VzzNDwUwV).

## Issues

Found an issue with Remotion? [File an issue here](https://github.com/remotion-dev/remotion/issues/new).

## License

Note that for some entities a company license is needed. [Read the terms here](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).
