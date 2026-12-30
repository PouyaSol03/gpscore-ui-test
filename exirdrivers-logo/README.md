# ExirDrivers logo package

## 1. App icon in Android Studio (fastest)

Copy the folder `android/app/src/main/res` over your project's `app/src/main/res`.
Say "Replace" for the files that already exist (`ic_launcher*`).

You get:

| File | What it is |
|---|---|
| `mipmap-anydpi-v26/ic_launcher.xml`, `ic_launcher_round.xml` | Adaptive icon (Android 8+) |
| `drawable/ic_launcher_foreground.xml` | White mark, inside the 66dp safe zone |
| `drawable/ic_launcher_monochrome.xml` | Themed icon layer (Android 13+) |
| `values/exirdrivers_colors.xml` | `ic_launcher_background` #3381F6 and brand colors |
| `mipmap-mdpi … xxxhdpi/ic_launcher.png`, `ic_launcher_round.png` | Legacy icons for Android 7 and older |
| `drawable/exirdrivers_mark.xml`, `exirdrivers_mark_white.xml` | The mark for use on screens (ImageView, sign-in) |

`AndroidManifest.xml` should already have:

```xml
<application
    android:icon="@mipmap/ic_launcher"
    android:roundIcon="@mipmap/ic_launcher_round" ... >
```

The `<monochrome>` layer needs `compileSdk 33` or higher. On an older compileSdk,
delete the `<monochrome …/>` line from both `ic_launcher*.xml` files.

Already have a `values/colors.xml` with `ic_launcher_background`? Delete that one line there,
or delete it from `exirdrivers_colors.xml`, so the name is not defined twice.

### Alternative: Image Asset Studio
Right-click `res` › New › Image Asset › Launcher Icons (Adaptive and Legacy):
- Foreground layer › Source Asset › Image › `svg/ic_launcher_foreground.svg`, Resize 100%
- Background layer › Color › `#3381F6`
- Options › Monochrome (if shown) › `svg/ic_launcher_monochrome.svg`

## 2. Splash screen (Android 12+ SplashScreen API)

```xml
<item name="windowSplashScreenBackground">@color/exirdrivers_blue</item>
<item name="windowSplashScreenAnimatedIcon">@drawable/ic_launcher_foreground</item>
```

## 3. Google Play
`playstore/ic_launcher-playstore-512.png`: 512×512, full square. Play rounds the corners itself.

## 4. Logos for screens, web and print (`brand/`)
- `exirdrivers-stacked-caps-*`: mark with EXIR DRIVERS under it (same style as EXIR.T.C.)
- `exirdrivers-stacked-name-*`: mark with ExirDrivers under it
- `exirdrivers-horizontal-*`: mark and name side by side
- `-light` white background, `-blue` brand blue, `-dark` night mode, `-transparent` no background
- SVG = vector master (text is already shapes, no font needed); `png/` = 1600px

## Colors
| Name | Hex |
|---|---|
| Exir blue (logo) | #3381F6 |
| Button blue (white text on it) | #2A6EE0 |
| Ink / text | #1B2240 |
| Blue, dark mode | #7C9BFF |
| Background, dark mode | #0E1328 |

## Rules
- Only blue, white, ink or one solid color. No gradient, shadow, stretching or rotating.
- Clear space around the mark at least the ring's thickness.
- The arrow always points up. Do not mirror it in RTL layouts.
