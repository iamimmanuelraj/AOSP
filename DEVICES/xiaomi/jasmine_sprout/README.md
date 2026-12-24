---
# Site data (aosp.immanuelraj.dev). ota_feeds: Updater feeds published even before the first release.
ota_feeds: [lineageos-24]
---
# Xiaomi Mi A2 (jasmine_sprout)

[![Latest](https://img.shields.io/badge/Latest-LineageOS%20%C2%B7%2024.12.2026-0b3d44?style=for-the-badge&logo=lineageos&logoColor=white)](ROMS/LineageOS/README.md)

Snapdragon 660 · A/B · everything I've built for the Mi A2. Read the [Standing Instructions](Standing_Instructions.md) before flashing.

## ROMs

| ROM | Status | Download | Docs |
| --- | --- | --- | --- |
| **LineageOS** | Unofficial · active | [GitHub Releases](https://github.com/iamimmanuelraj/AOSP/releases/tag/lineageos-24.0-jasmine_sprout-20261224) | [Builds](ROMS/LineageOS/README.md) · [Changelog](ROMS/LineageOS/CHANGELOG.md) |
| **PixelExperience** | Official | [pixelexperience.org](https://get.pixelexperience.org/jasmine_sprout) | [Info](ROMS/PixelExperience/README.md) · [Changelog](ROMS/PixelExperience/CHANGELOG.md) |
| **PixelExperience** 11 Plus, 12, 12.1, 14 alpha | Unofficial · archived | [GitHub release](https://github.com/iamimmanuelraj/AOSP/releases/tag/Import-From-Sourceforge) | [Info](ROMS/PixelExperience/README.md) |
| **PixelOS** 14 | Unofficial · archived | [GitHub release](https://github.com/iamimmanuelraj/AOSP/releases/tag/Import-From-Sourceforge) | - |
| **ArrowOS** | Official | [arrowos.net](https://arrowos.net/download) | [Info](ROMS/ArrowOS/README.md) |
| **ArrowOS** 13 (GApps) | Unofficial · archived | [GitHub release](https://github.com/iamimmanuelraj/AOSP/releases/tag/Import-From-Sourceforge) | [Info](ROMS/ArrowOS/README.md) |
| **PixelExtended** | Official | [Pling](https://www.pling.com/p/1655281) · [project SourceForge](https://sourceforge.net/projects/pixelextended/files/jasmine_sprout) | [Info](ROMS/PixelExtended/README.md) · [Changelog](ROMS/PixelExtended/CHANGELOG.md) |
| **Legion OS** | Official | [project SourceForge](https://sourceforge.net/projects/legionrom/files/jasmine_sprout) | - |
| **Freaky OS** | Unofficial · test builds | [TeamNeon SourceForge](https://sourceforge.net/projects/teamneon-ports/files/Test-Builds/freaky/) | - |

*My own SourceForge projects were removed for inactivity, so all builds from them now live in the [Import From SourceForge](https://github.com/iamimmanuelraj/AOSP/releases/tag/Import-From-Sourceforge) release. Some other ROMs I've built, like EVOX and AEX, may not have links. If you find them, let me know and I'll add them here.*

## Kernels

| Kernel | Notes |
| --- | --- |
| [android_kernel_xiaomi_sdm660](https://github.com/iamimmanuelraj/android_kernel_xiaomi_sdm660/tree/lineage-24.0) | LineageOS SDM660 4.19, branch `lineage-24.0` - used by LineageOS 24 |
| [android_kernel_xiaomi_sdm660](https://github.com/iamimmanuelraj/android_kernel_xiaomi_sdm660/tree/lineage-23.2) | LineageOS SDM660 4.19, branch `lineage-23.2` - used by LineageOS 23.2 |
| [kernel_xiaomi_jasmine_sprout](https://github.com/iamimmanuelraj/kernel_xiaomi_jasmine_sprout) | 4.19 kernel with Android 16 support (first 23.2 test build) |
| [android_kernel_xiaomi_jasmine_sprout](https://github.com/iamimmanuelraj/android_kernel_xiaomi_jasmine_sprout) | Earlier kernel used by my older ROMs |

## Recovery

| Project | Status | Download |
| --- | --- | --- |
| **TWRP** 3.5.2, 3.6 | Unofficial · archived | [GitHub release](https://github.com/iamimmanuelraj/AOSP/releases/tag/Import-From-Sourceforge) · [Pling](https://www.pling.com/p/1671453) |

## Before you flash

| Guide | What it covers |
| --- | --- |
| [Standing Instructions](Standing_Instructions.md) | What to expect from my builds, support rules |
| [General flashing instructions](FLASHING/General_Flashing_Instructions.md) | The basics for every ROM |
| [Retrofit dynamic partitions](FLASHING/RETROFIT_DYNAMIC_PARTITION/About.md) | What RDAP is · [How to flash](FLASHING/RETROFIT_DYNAMIC_PARTITION/Flashing_Instructions.md) · [FAQs](FLASHING/RETROFIT_DYNAMIC_PARTITION/FAQs.md) |
| [File-based encryption](FLASHING/FBE/About.md) | What FBE means for your data |

<details>
<summary><b>Other mirrors</b></summary>

- [PixelExperience UNOFFICIAL - old builds (Pling)](https://www.pling.com/p/1671391)
- [PixelExperience UNOFFICIAL - old builds (AndroidFileHost)](https://androidfilehost.com/?w=files&flid=315505)
- [Pixel Extended OFFICIAL - Mi A2 and Redmi Note 5 Pro (Pling)](https://www.pling.com/p/1655281)
- [TWRP UNOFFICIAL - Mi A2 (Pling)](https://www.pling.com/p/1671453)

</details>

*Changelogs: I've tried to remember and add all of them. Very old builds may not have one, and some builds in between may never have been released or logged.*

[Back to all devices](../../../README.md#devices)
