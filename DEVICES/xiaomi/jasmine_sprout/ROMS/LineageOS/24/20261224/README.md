---
ota:
  vanilla:
    filename: lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout.zip
    type: unofficial
    version: '24.0'
    datetime: 1798136691
    os_sdk_level: 37
    os_patch_level: '2026-12-01'
    ota_property_files: payload_metadata.bin:4525:59284,payload.bin:4525:1396127798,payload_properties.txt:1396132381:155,apex_info.pb:2287:1414,care_map.pb:3748:730,metadata:69:702,metadata.pb:839:1400
    size: 1396135612
    sha256: 66f12ec482486c6b7988b27bbe3ad4d300d8ade722dc25d3516746e09992e8be
    url: https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout.zip
  gapps:
    filename: lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps.zip
    type: unofficial
    version: '24.0'
    datetime: 1798137059
    os_sdk_level: 37
    os_patch_level: '2026-12-01'
    ota_property_files: payload_metadata.bin:4559:73027,payload.bin:4559:1733848733,payload_properties.txt:1733853350:155,apex_info.pb:2287:1448,care_map.pb:3782:730,metadata:69:702,metadata.pb:839:1400
    size: 1733856581
    sha256: 595ff4200bd2d16f9250818a8c39b6b15cdcf05d3ee9dfceae6c6f8c49e85ef5
    url: https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps.zip
ota_enabled: true
---
# LineageOS 24 (Android 17) - Xiaomi Mi A2 (jasmine_sprout) - 24.12.2026

![Merry Christmas - LineageOS 24 - Mi A2](banner.png)

**UNOFFICIAL - user build, release-keys signed - Encrypted build (file-based encryption, AES-256-XTS) - Build date 24.12.2026**

> **Christmas release with a camera fix for phones sold outside India:** the 15.12.2026 build was missing camera tuning files that every non-India Mi A2 needs, so those phones had no working camera. This build puts them back.
>
> Needs an unlocked bootloader. Changelog: [CHANGELOG.md](../../CHANGELOG.md).
>
> **Coming from 15.12.2026: no wipe needed.** Update through the built-in **Updater** (Settings > System > Updater) and stay on the same variant (Vanilla or GApps).
>
> **⚠️ Coming from LineageOS 23.2 or any other ROM: clean flash required - all data will be lost.** You must format data, which erases everything on the phone: apps, settings, photos, downloads. Back up first.

## Build identifiers

| | |
| --- | --- |
| Android / ROM | Android 17, LineageOS 24 - **Vanilla** (no Google apps) or **GApps** (MindTheGapps built in; not Play Store certified) |
| Build type | **user** build, **release-keys** signed |
| SELinux | **Enforcing** |
| Verified boot | **dm-verity** (AVB 2.0 hashtree on all dynamic partitions, signed vbmeta); bootloader stays unlocked |
| Kernel | **4.19** (LineageOS SDM660 kernel) |
| Partitions | A/B with **retrofit dynamic partitions** (super = system + vendor); `super_empty.img` needed on first install |
| Filesystems | **EROFS** (lz4) for system, vendor, product, system_ext, odm; f2fs for data |
| Encryption | File-based encryption v2 (AES-256-XTS) + metadata encryption |
| Haptics | **QTI haptics** (QTI vibrator HAL) |
| Apps | **64-bit apps only** |
| Updates | A/B updates through the LineageOS Updater (background install, streaming) |

## Downloads

**[Release page (all files)](https://github.com/iamimmanuelraj/AOSP/releases/tag/lineageos-24.0-jasmine_sprout-20261224)**

| File | Use |
| --- | --- |
| [lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout.zip](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout.zip) | The ROM, **Vanilla** - no Google apps (sideload from recovery) |
| [lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps.zip](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps.zip) | The ROM, **GApps** - MindTheGapps built in (sideload from recovery). Flashable GApps zips don't work on this ROM (EROFS + dm-verity), so pick this one if you want Google apps |
| [recovery-lineage-24.0-20261224-jasmine_sprout.img](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/recovery-lineage-24.0-20261224-jasmine_sprout.img) | Recovery image (this device uses recovery-as-boot, so it is flashed to `boot`); only needed for a new install |
| [super_empty-lineage-24.0-jasmine_sprout.img](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/super_empty-lineage-24.0-jasmine_sprout.img) | Empty super image for the retrofit dynamic partitions (first install only) |
| [lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-boot.img](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-boot.img), [lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-vbmeta.img](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-vbmeta.img), [lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-super_system.0.img](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-super_system.0.img), [lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-super_system.1.img](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-super_system.1.img), [lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-super_vendor.img](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-super_vendor.img) | Fastboot images, **Vanilla**, for the [web installer](https://aosp.immanuelraj.dev/install/web/) (it downloads them by itself). super_system comes in two sparse parts, flashed one after the other |
| [lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps-boot.img](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps-boot.img), [lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps-vbmeta.img](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps-vbmeta.img), [lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps-super_system.0.img](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps-super_system.0.img), [lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps-super_system.1.img](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps-super_system.1.img), [lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps-super_vendor.img](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps-super_vendor.img) | Fastboot images, **GApps**, for the web installer |
| [SHA256SUMS](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/SHA256SUMS) | Checksums for all files above |
| [lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout.zip.sha256](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout.zip.sha256), [lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps.zip.sha256](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-24.0-jasmine_sprout-20261224/lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps.zip.sha256) | Checksum of each ROM zip |
| [copy-partitions-20210323_1922.zip](https://github.com/PixelExperience-Devices/blobs/raw/main/copy-partitions-20210323_1922.zip) | Makes the firmware partitions consistent (once per device, from PixelExperience-Devices/blobs) |

Verify your downloads (all files in one folder): `sha256sum -c SHA256SUMS`

## Release notes

**Merry Christmas!** 🎄 Thank you for another year of installing, testing, breaking and reporting. Your logs are what made this fix possible. I wish you and your family a peaceful Christmas and a happy New Year, and I hope your Mi A2 takes a few good photos of it.

Changes since 15.12.2026. The same notes are on the [release page](https://github.com/iamimmanuelraj/AOSP/releases/tag/lineageos-24.0-jasmine_sprout-20261224).

- **Camera on non-India phones (Global and other regions).** The 15.12.2026 build left out 139 camera tuning files that only non-India phones use. The camera service couldn't start there, so apps found no camera and the flashlight didn't work. All 139 files are back, identical to the ones in LineageOS 23.2. India phones use a different set and aren't affected. Reported in [#14](https://github.com/iamimmanuelraj/AOSP/issues/14), [#15](https://github.com/iamimmanuelraj/AOSP/issues/15) and [#16](https://github.com/iamimmanuelraj/AOSP/issues/16) - thank you for the logs and the analysis.
- **Not yet tested on a non-India phone.** If your camera still doesn't work after this update, please say so in [#14](https://github.com/iamimmanuelraj/AOSP/issues/14).
- Nothing else changes for users: same LineageOS source, kernel and security update (1 December 2026) as 15.12.2026.

Everything new in LineageOS 24 compared to 23.2 is in the [15.12.2026 release notes](../20261215/README.md#release-notes).

## Updates

This build checks for updates by itself. When a new build is out, Settings > System > Updater shows it: tap **Download** (or **Install** when streaming is on), keep using the phone while it installs into the other slot, then restart. If the new build doesn't boot, the phone goes back to the old one by itself. Stay on the same variant: the Vanilla build only offers Vanilla updates, GApps only GApps.

## Flashing instructions (new install)

**Easiest: the [web installer](https://aosp.immanuelraj.dev/install/web/).** In Chrome or Edge on a computer, **Install LineageOS** unlocks the bootloader, updates the stock firmware and installs this release (Vanilla or GApps); **Flash stock** puts the phone back on stock Android 10 and locks it like from the factory. Everything runs over USB, without installing adb or fastboot. The steps below do the same by hand.

Mi A2 uses **retrofit dynamic partitions**, so the install follows the same procedure as the [PixelExperience Mi A2 install guide](https://wiki.pixelexperience.org/devices/jasmine_sprout/install/), with the files above.

**Before you start**

1. Read all the steps once. Stop if any step fails.
2. Install `adb` and `fastboot` (fastboot 31.0.2 or newer).
3. Enable USB debugging. Back up your data: the bootloader unlock and the data format below erase everything.
4. The device should be on the latest stock Android 10 firmware (V11.0.28.0): the ROM uses the stock audio calibration.
5. Unlock the bootloader if it is still locked (once per device): enable OEM unlock, `adb reboot bootloader`, then `fastboot oem unlock`.

**1. Flash the recovery**

1. `adb reboot bootloader` (or power off and hold Volume Down + Power).
2. `fastboot flash boot recovery-lineage-24.0-20261224-jasmine_sprout.img`
   - If fastboot reports a `boot__a`/`boot__b` slot name, update fastboot, or flash to the slot it names (e.g. `boot_a`).
3. Reboot into recovery: power off, hold Volume Up + Power until the logo appears, and keep Volume Up held after releasing Power.

**2. Make firmware partitions consistent (once per device)**

1. In recovery choose **Apply update > Apply from ADB**.
2. `adb sideload copy-partitions-20210323_1922.zip`
3. In recovery choose **Advanced > Reboot to recovery**.

**3. Flash super_empty.img (first installation only)**

1. In recovery choose **Advanced > Reboot to bootloader** (or run `fastboot reboot bootloader` / `adb reboot bootloader`).
   This must be the normal bootloader (`fastboot devices` shows `fastboot`), **not** recovery's "Enter fastboot" (fastbootd):
   in fastbootd, `wipe-super` fails with `Resizing 'vendor_b' FAILED (remote: 'Not enough space to resize partition')`.
2. `fastboot wipe-super super_empty-lineage-24.0-jasmine_sprout.img`
   - Don't add `--slot=all`: the Mi A2 bootloader stops with `Could not check if partition vendor has slot all`.
   - Expected output: `Writing 'system_b' OKAY`, `Writing 'vendor' OKAY` (vendor is 0 KB, that's normal), `Finished`.
3. Boot back into recovery: power off, hold Volume Up + Power.

**4. Install LineageOS**

1. In recovery choose **Factory reset > Format data / factory reset** and continue. This is required because the build is encrypted; it deletes internal storage.
2. Go back to the main menu, choose **Apply update > Apply from ADB**.
3. `adb sideload lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout.zip` (Vanilla) or `adb sideload lineage-24.0-20261224-UNOFFICIAL-jasmine_sprout-gapps.zip` (GApps)
4. When it finishes, go back and choose **Reboot system now**.

The first boot takes a few minutes. If it drops back to the bootloader or recovery, redo the steps above.

## Support

Found a bug? Open an issue: [github.com/iamimmanuelraj/AOSP/issues](https://github.com/iamimmanuelraj/AOSP/issues). Include the build date, the variant (Vanilla or GApps) and what you did.
