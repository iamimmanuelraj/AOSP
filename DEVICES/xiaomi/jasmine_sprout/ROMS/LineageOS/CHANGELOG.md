# LineageOS changelog - Xiaomi Mi A2 (jasmine_sprout)

## LineageOS 24 (Android 17) - 24.12.2026 (Christmas release)

[Release](https://github.com/iamimmanuelraj/AOSP/releases/tag/lineageos-24.0-jasmine_sprout-20261224) - user build, release-keys signed, security patch 2026-12-01. **Coming from 15.12.2026: no wipe needed** (update through the Updater). New install or coming from 23.2: clean flash (format data).

- Camera fixed on non-India phones: 139 tuning files that only those phones use were missing from 15.12.2026, so the camera service couldn't start
- LineageOS source, kernel and security update unchanged from 15.12.2026

## LineageOS 24 (Android 17) - 15.12.2026

[Release](https://github.com/iamimmanuelraj/AOSP/releases/tag/lineageos-24.0-jasmine_sprout-20261215) - user build, release-keys signed, security patch 2026-12-01. **Clean flash required - all data will be lost** (format data), also when coming from LineageOS 23.2.

- Android 17 (LineageOS 24); two variants: Vanilla and GApps (MindTheGapps built in; not Play Store certified)
- Over-the-air updates through the built-in Updater: A/B, installs in the background and needs one restart; separate feeds for Vanilla and GApps
- Smoother UI and faster app starts: Pixel power HAL (libperfmgr), stronger launch and touch boosts, SurfaceFlinger on the big cores, GPU-heavy effects (blur, rounded corners, edge stretch, wallpaper zoom) off by default
- Storage and memory: mq-deadline for the eMMC, LZ4 app compression on /data, system apps precompiled again, more free RAM
- New thermal system (Pixel thermal HAL): much less throttling on the charger, skin temperature held near 45 °C; thermal sensors read the right chips
- Charging: "Not charging" lock-up fixed, stock cold/heat charging limits, steadier USB-PD charging, charger state shown correctly, restarts are full hardware resets again (charger readings and USB-C audio/OTG keep working)
- Battery: deep Doze works, cycle count and battery health in Settings, stock power profile
- Display: stock auto-brightness curve, darker minimum brightness, Natural colours by default, hung panel recovers by itself
- Audio: stock Xiaomi calibration (Dirac) is back, recordings at stock levels again; safe-volume warning at step 20 for all headphones
- Camera: Aperture replaces GCam Go; 20 MP front mode in good light, 5 MP from the front and Night lenses, India tuning on India units, brighter front flash, 30-minute camera crash fixed
- Video: VP9 hardware decoding up to 4K30, YouTube 4K60 plays in 4K (not smooth)
- Wi-Fi: fewer standby wake-ups, no automatic WPA3 upgrade of WPA2 networks, hotspot fixes (WPA3, Wi-Fi 5, "Extend compatibility")
- USB: accessory deadlock fixed, faster MTP transfers, USB debugging exposes adb only
- Fingerprint pocket mode; "Prevent accidental wake-up" on and double tap to wake off by default
- Vendor components updated from the Zebra helios Android 14 firmware (also SDM660), including the Adreno driver and the GPS stack
- Security: more than 330 kernel CVEs fixed, kernel CFI and GPU hardening on, safer database writes
- 64-bit apps only

Full release notes: see the [release page](https://github.com/iamimmanuelraj/AOSP/releases/tag/lineageos-24.0-jasmine_sprout-20261215).

## LineageOS 23.2 (Android 16) - 28.10.2026

[Release](https://github.com/iamimmanuelraj/AOSP/releases/tag/lineageos-23.2-jasmine_sprout-20261028) - user build, release-keys signed, security patch 2026-10-01. **Coming from 17.10.2026: no wipe needed** (same keys, install as an update). New install: clean flash (format data).

- Bluetooth fixed: it crashed at every start on 17.10.2026 (the SELinux certificate map listed the AOSP test key instead of the release key)
- GApps zip installs again: on 17.10.2026 recovery stopped it with error 28 (the zip was a few minutes older than the recovery image, so recovery treated it as a downgrade)
- Synced with the latest LineageOS 23.2 source - security update shown in Settings: 1 October 2026 (was 1 September 2026)
- Device tree, vendor and kernel unchanged from 17.10.2026

## LineageOS 23.2 (Android 16) - 17.10.2026

[Release](https://github.com/iamimmanuelraj/AOSP/releases/tag/lineageos-23.2-jasmine_sprout-20261017) - user build, release-keys signed, security patch 2026-09-01. **Clean flash required - all data will be lost** (format data), also when coming from 09.10.2026.

- 18.10.2026 update: battery LED (charging) and notification LED fixed; charging control (limit, schedule, bypass)
- Two variants: Vanilla and GApps (MindTheGapps built in; not Play Store certified)
- Switched to the LineageOS SDM660 4.19 kernel
- Mobile network: calls, SMS, mobile data, VoLTE and Wi-Fi calling
- Fingerprint (Goodix and FPC sensors) and double tap to wake
- Battery: correct battery profile, temperature, charging and design capacity; RRADC / fuel gauge fixes
- USB: file transfer (MTP), USB tethering and adb through the QTI USB gadget HAL
- Audio: real-time priority for the audio HAL; dual-mic noise suppression for recording, voice notes, VoIP and calls; corrected stereo mic routing
- Video: HEVC 10-bit / HDR10 playback fix
- Thermal HAL: temperatures and thermal status for apps
- Swipe (gesture) typing in the built-in keyboard
- Widevine DRM enabled (Level 3)
- Location: Wi-Fi assisted positioning and sensor-assisted GNSS
- IMS video calling (ViLTE) libraries fixed
- Removed features the phone does not have (barometer, unused HALs)
- SELinux and log cleanup (denials, log spam, CPU boost errors)

Known issues: Widevine L3 only. Fingerprint: Goodix and FPC sensors are supported (FPC confirmed by a user on 28.10.2026).

## LineageOS 23.2 (Android 16) - 09.10.2026

[Release](https://github.com/iamimmanuelraj/AOSP/releases/tag/lineageos-23.2-jasmine_sprout-20261009) - first test build (test-keys).

- First boot of LineageOS 23.2 on the Mi A2 with the 4.19 kernel and retrofit dynamic partitions
- Display, USB, Wi-Fi hardware and adb working
