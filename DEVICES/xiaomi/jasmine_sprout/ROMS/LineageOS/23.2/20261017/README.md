# LineageOS 23.2 (Android 16) - Xiaomi Mi A2 (jasmine_sprout) - 17.10.2026

![LineageOS 23.2 - Mi A2](banner.png)

**UNOFFICIAL - user build, release-keys signed - Encrypted build (file-based encryption, AES-256-XTS) - Build date 17.10.2026 (updated 18.10.2026)**

> **⚠️ Bluetooth crashes at every start on this build, and the GApps zip stops with error 28. Update to [28.10.2026](../20261028/README.md) (no wipe needed).**
>
> Updated 18.10.2026: battery and notification LED, charging control.
>
> Needs an unlocked bootloader. Changelog: [CHANGELOG.md](../../CHANGELOG.md).
>
> Known issues: Widevine is Level 3 only. Fingerprint: Goodix and FPC sensors are supported (FPC confirmed by a user on 28.10.2026).
>
> **⚠️ Clean flash required - all data will be lost.** You must format data, which erases everything on the phone: apps, settings, photos, downloads and the rest of internal storage. Back up first. This also applies if you are on the 09.10.2026 build (this one is signed with different keys).

## Build identifiers

| | |
| --- | --- |
| Android / ROM | Android 16, LineageOS 23.2 - **Vanilla** (no Google apps) or **GApps** (MindTheGapps built in; not Play Store certified) |
| Build type | **user** build, **release-keys** signed |
| SELinux | **Enforcing** |
| Verified boot | **dm-verity** (AVB 2.0 hashtree on all dynamic partitions, signed vbmeta); bootloader stays unlocked |
| Kernel | **4.19** (LineageOS SDM660 kernel) |
| Partitions | A/B with **retrofit dynamic partitions** (super = system + vendor); `super_empty.img` needed on first install |
| Filesystems | **EROFS** (lz4) for system, vendor, product, system_ext, odm; f2fs for data |
| Encryption | File-based encryption v2 (AES-256-XTS) + metadata encryption |
| Haptics | **QTI haptics** (QTI vibrator HAL) |

## Downloads

**[Release page (all files)](https://github.com/iamimmanuelraj/AOSP/releases/tag/lineageos-23.2-jasmine_sprout-20261017)**

| File | Use |
| --- | --- |
| [lineage-23.2-20261017-UNOFFICIAL-jasmine_sprout.zip](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-23.2-jasmine_sprout-20261017/lineage-23.2-20261017-UNOFFICIAL-jasmine_sprout.zip) | The ROM, **Vanilla** - no Google apps (sideload from recovery) |
| [lineage-23.2-20261017-UNOFFICIAL-jasmine_sprout-GAPPS.zip](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-23.2-jasmine_sprout-20261017/lineage-23.2-20261017-UNOFFICIAL-jasmine_sprout-GAPPS.zip) | The ROM, **GApps** - MindTheGapps built in (sideload from recovery). Flashable GApps zips don't work on this ROM (EROFS + dm-verity), so pick this one if you want Google apps |
| [recovery-lineage-23.2-20261017-jasmine_sprout.img](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-23.2-jasmine_sprout-20261017/recovery-lineage-23.2-20261017-jasmine_sprout.img) | Recovery image (this device uses recovery-as-boot, so it is flashed to `boot`) |
| [super_empty-lineage-23.2-jasmine_sprout.img](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-23.2-jasmine_sprout-20261017/super_empty-lineage-23.2-jasmine_sprout.img) | Empty super image for the retrofit dynamic partitions (first install only) |
| [SHA256SUMS](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-23.2-jasmine_sprout-20261017/SHA256SUMS) | Checksums for all files above |
| [lineage-23.2-20261017-UNOFFICIAL-jasmine_sprout.zip.sha256](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-23.2-jasmine_sprout-20261017/lineage-23.2-20261017-UNOFFICIAL-jasmine_sprout.zip.sha256), [lineage-23.2-20261017-UNOFFICIAL-jasmine_sprout-GAPPS.zip.sha256](https://github.com/iamimmanuelraj/AOSP/releases/download/lineageos-23.2-jasmine_sprout-20261017/lineage-23.2-20261017-UNOFFICIAL-jasmine_sprout-GAPPS.zip.sha256) | Checksum of each ROM zip |
| [copy-partitions-20210323_1922.zip](https://github.com/PixelExperience-Devices/blobs/raw/main/copy-partitions-20210323_1922.zip) | Makes the firmware partitions consistent (once per device, from PixelExperience-Devices/blobs) |

Verify your downloads (all files in one folder): `sha256sum -c SHA256SUMS`

## Release notes

Changes since 09.10.2026. The same notes are on the [release page](https://github.com/iamimmanuelraj/AOSP/releases/tag/lineageos-23.2-jasmine_sprout-20261017).

- LineageOS SDM660 4.19 kernel
- Mobile network works: calls, SMS, mobile data, VoLTE, Wi-Fi calling
- Fingerprint (Goodix), double tap to wake
- Battery: correct battery profile, temperature, charging and design capacity; RRADC/fuel-gauge fixes
- USB: file transfer (MTP), USB tethering, adb (QTI USB gadget HAL)
- Audio: real-time priority for the audio HAL, dual-mic noise suppression (Fluence) for recording, voice notes, VoIP and calls
- Video: HEVC 10-bit / HDR10 playback fix
- Thermal HAL (temperatures and thermal status for apps), CPU boost cleanup
- Swipe (gesture) typing in the built-in keyboard
- Widevine DRM enabled (Level 3)
- Release-key signed user build, SELinux enforcing, many log/SELinux cleanups
- **18.10.2026 update:** battery LED (charging indicator, Settings > Battery > Battery light) and notification LED work; **charging control** (charge limit, scheduled charging, bypass charging) in Settings > Battery

**Works:** display, Wi-Fi, Bluetooth, mobile network (calls/SMS/data/VoLTE/VoWiFi), cameras (rear dual + front), audio, mics, fingerprint, GPS, sensors, USB (MTP/tethering/adb), DT2W, battery/notification LED, charging control, encryption.

## Flashing instructions

Mi A2 uses **retrofit dynamic partitions**, so the install follows the same procedure as the [PixelExperience Mi A2 install guide](https://wiki.pixelexperience.org/devices/jasmine_sprout/install/), with the files above.

**Before you start**

1. Read all the steps once. Stop if any step fails.
2. Install `adb` and `fastboot` (fastboot 31.0.2 or newer).
3. Enable USB debugging. Back up your data: the bootloader unlock and the data format below erase everything.
4. The device should be on the latest stock Android 10 firmware.
5. Unlock the bootloader if it is still locked (once per device): enable OEM unlock, `adb reboot bootloader`, then `fastboot oem unlock`.

**1. Flash the recovery**

1. `adb reboot bootloader` (or power off and hold Volume Down + Power).
2. `fastboot flash boot recovery-lineage-23.2-20261017-jasmine_sprout.img`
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
2. `fastboot wipe-super super_empty-lineage-23.2-jasmine_sprout.img`
   - Don't add `--slot=all`: the Mi A2 bootloader stops with `Could not check if partition vendor has slot all`.
   - Expected output: `Writing 'system_b' OKAY`, `Writing 'vendor' OKAY` (vendor is 0 KB, that's normal), `Finished`.
3. Boot back into recovery: power off, hold Volume Up + Power.

**4. Install LineageOS**

1. In recovery choose **Factory reset > Format data / factory reset** and continue. This is required because the build is encrypted; it deletes internal storage.
2. Go back to the main menu, choose **Apply update > Apply from ADB**.
3. `adb sideload lineage-23.2-20261017-UNOFFICIAL-jasmine_sprout.zip` (Vanilla) or `adb sideload lineage-23.2-20261017-UNOFFICIAL-jasmine_sprout-GAPPS.zip` (GApps)
4. When it finishes, go back and choose **Reboot system now**.

The first boot takes a few minutes. If it drops back to the bootloader or recovery, redo the steps above.

