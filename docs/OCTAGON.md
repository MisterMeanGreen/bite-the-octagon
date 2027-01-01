# Bite the Octagon edition

This repository holds one video, `octagon`. [Probable Video Editor](https://github.com/FuouM/probable-video-editor) (pve) is a dependency: `package.json` names one commit, and `bun install` gets it. Its source is in `node_modules/pve/`, with the engine guide (`docs/ENGINE.md`) and the player guide (`docs/SITE.md`).

## What belongs to this repository

| Part | Holds |
|---|---|
| `projects/octagon/` | The video. The song, the site MP3 and the web packs of the footage are in git. The repository has no CI and no release assets, so a clone can build the site. |
| `site/` | The web player. It is the player of pve with three additions, and it replaces that player. |
| `site/apple-audio.ts` | The sound on an iPhone or an iPad (see "iPhone sound"). `site/player.ts` picks it there. |
| `site/auto-quality.ts` | The automatic quality (RES: Auto) of pull request 47 of pve, which pve has not merged. |
| `site/edition.ts` | A phone opens at 960 x 540, and the menu bar leads to this repository and to `watch.html`. `site/boot.ts` imports it first. |
| `patches/` | The live resolution in the engine, which the automatic quality needs: about 100 lines in four files. Bun applies them at each install. |
| `public/` | `watch.html` and `bite-the-octagon.webm`, the recording of the player. They go to the root of the site. |
| Root files | `studio.ts`, `choose.ts`, the `.cmd` launchers, `Notices/`, `webm/`. |

## Take a newer pve

1. Set another commit of pve in `package.json` and run `bun install`.
2. The patch belongs to one commit. Make it again: `bun patch pve`, put the changes of the old patch into `node_modules/pve/`, then `bun patch --commit node_modules/pve`. Delete the old file in `patches/`. When pve has the live resolution itself, the patch is not needed.
3. Compare `site/player.ts` with `node_modules/pve/app/site/player.ts` and take the changes that you want.
4. Run the checks:

```sh
bun run typecheck
bun test
bun pve check -p octagon
bun run site:data octagon --keep-audio
```

## Pictures

All pictures are assets of `projects/octagon/video/library.json`.

| Asset | Holds |
|---|---|
| `take-*` (footage, `assets/takes/`) | The filmed takes as VP9 WebM, most with transparency. `takes.json` says what each frame is. |
| `bg` (set) | The 27 held backgrounds. |
| `cells` (set) | The cell tables of the performer banks: the place and the anchors of each exposure. |
| `cues`, `takes` | The score data and the frame table of the takes. |
| `stop`, `peek`, the six fonts | Stills and type. |

The takes name their colour matrix (BT.601). pve reads a file of 1280 px or more without a matrix as BT.709, which would shift the colours of the larger takes.

### How the takes load

The video has one scene file, `scenes/cabaret.ts`. The score (`_score.ts`, with a part for each section of the song: `_verse.ts`, `_reply.ts`, `_night.ts`, `_gates.ts`, `_finale.ts`) draws each frame on one canvas, so a take is a set of pictures for `drawImage`. The scene keeps them in a `PictureStore` of pve (`node_modules/pve/packages/engine/src/picturestore.ts`), which loads them when the song needs them:

1. At load, the score runs once on a canvas that only takes notes (`Rehearsal`, `node_modules/pve/packages/engine/src/canvaswarm.ts`). This gives the pictures of each moment. It also draws the first frame with each kind of drawing once, so Chrome compiles its programs before Play.
2. Before a frame, a frame step (`ctx.beforeFrame`) asks for the pictures of that frame. A still and an export wait for them. Playback shows the frame a little late.
3. In the background, the pictures that show next load in the order of the song, from the place where the song is.
4. On a computer the page keeps all pictures (about 1.43 GB at 1x). A limit below the total made the page load pictures again for as long as the song played. A phone keeps 384 MB: the pictures that show soonest stay.

A picture is cut to the part that shows (`trim` of `footageFrames`), so the clear border of a transparent take costs no memory and no drawing. The store keeps where that part sits in the frame (`StoredPicture.at`), and `cut()` in `_stage.ts` places it.

The singer is a take of its own, `singer` in `cabaret.ts`. Each of the 120 pairs of a pose and an expression is a finished picture: the patch, the jaw and the eyelids are done once, before the song shows it, by the same code as before. Change `applyLids` or `articulate` and the pictures follow, there is no file to make again. The ring of eight faces uses smaller copies (0.6x), because a large picture that is drawn small costs time in every frame.

## Resolution

On a computer RES is on Auto, the automatic quality (`site/auto-quality.ts`). It makes the render targets of the engine smaller while the song plays on a slow computer. The cost of this video is its canvas, so `cabaret.ts` draws on a canvas of the size that the player draws now (`liveFactorOf`), and keeps one canvas for each size. A visitor who wants every pixel picks 1x in RES.

A phone opens at 0.5x (960 x 540) and stays there, as before. At the output scale 0.5x a picture shows at half its size. A take wider than 960 px has a small web pack of pve. The other takes and the backgrounds get smaller as they load (`halfPicture` of `picturestore.ts`), so the page holds a quarter of their pixels.

`tests/octagon-takes.test.ts` runs the score the same way and fails when it draws a picture that no take holds.

## iPhone sound

Safari on an iPhone loads no sound before the tap. A seek that is made before the element makes sound never ends: the element reports the new time, plays from 0 and holds back every later seek. `AppleAudioEngine` (`site/apple-audio.ts`) plays the song with the audio element of the phone, started inside the tap. It never seeks before the element makes sound. Then it jumps once and checks that the jump landed, with the opening muted until then. This was confirmed on a real iPhone. Every other device uses the audio engine of pve.

- `appleTouch()` finds an iPhone, an iPod or an iPad.
- `?debug=audio` shows the steps of the audio element on the page, for a phone without a console.
- `tests/apple-audio.test.js` holds its tests.

## Publish the site

The site is the branch `gh-pages`. It is updated by hand, together with `main`, with the same commit message.

```sh
bun run site:data octagon --keep-audio   # only after a source changed
bun run site:build                          # writes out/site/
```

Before the copy, play the built site (`bun run site:preview`) in Firefox and in Chrome, at Auto and with `&scale=0.5`, the size of a phone. Look at the refrain (0:21 to 0:33): the background must show behind every cutout. The two browsers make pictures in different ways, and a fault of one size does not show at the other.

Copy `out/site/` over a worktree of `gh-pages` and keep the old hashed files of `assets/`, so that an open page can still load them. A Windows checkout turns `index.html` and `watch.html` into CRLF: change them back to LF before the commit.

`site:data` makes the web packs of the takes (`projects/octagon/site/*.h264` and `site/footage/`). Commit them with the snapshot.
