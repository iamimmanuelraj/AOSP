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

> **Android 17 with OTA updates and a smoother UI:** LineageOS 24 for the Mi A2, with a new thermal system, charging, camera and audio improvements, and the 1 December 2026 security update.
>
> Needs an unlocked bootloader. Changelog: [CHANGELOG.md](../../CHANGELOG.md).
>
> **⚠️ Clean flash required - all data will be lost**, also when coming from LineageOS 23.2. You must format data, which erases everything on the phone: apps, settings, photos, downloads. Back up first.
>
> **Already on LineageOS 24?** No wipe needed: update through the built-in **Updater** (Settings > System > Updater).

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

**Merry Christmas!** 🎄 Thank you for another year of installing, testing, breaking and reporting. I wish you and your family a peaceful Christmas and a happy New Year.

What's new since LineageOS 23.2. The same notes are on the [release page](https://github.com/iamimmanuelraj/AOSP/releases/tag/lineageos-24.0-jasmine_sprout-20261224).

### Highlights

- **Android 17 on the Mi A2**, with the 4.19 kernel. It's encrypted, verified with dm-verity, and runs SELinux enforcing, as on 23.2.
- **Over-the-air updates.** The Updater now uses this project's own update feed, so you won't have to sideload future builds.
- **Smoother UI and faster app starts.** There's a new power HAL (the Pixel one), a better launch boost, and SurfaceFlinger now runs on the big CPU cores. Several visual effects that forced the GPU to draw whole frames are now off by default.
- **A new thermal system.** It throttles much less while the phone sits on the charger, but still keeps the case near 45 °C under heavy load.
- **Better recordings.** The stock Xiaomi audio calibration is back, so videos and voice recordings are about as loud as on stock again.
- **Camera upgrades.** A 20 MP front camera mode in good light, 5 MP photos from the second rear lens (now labelled "Night"), a brighter front flash, and India camera tuning on India units.
- **Charging fixes.** A bug that could leave the phone stuck on "Not charging" until a power-off is fixed. Charging now slows down in cold and heat like stock. USB-PD chargers charge faster and steadier.
- **Restarts are full hardware resets again, like stock.** This fixes wrong charger readings and USB-C headphones, DACs and OTG that stopped working after a restart.
- **Hundreds of kernel security fixes.** More than 330 known kernel vulnerabilities (CVEs) are fixed, and kernel control-flow integrity (CFI) is turned on.
- **New: fingerprint pocket mode.** A covered phone can no longer be unlocked by an accidental touch on the fingerprint sensor.


### Detailed changes

#### Updates and installation

- **The Updater works on this device.** Before, it asked the official LineageOS server, which has no builds for the Mi A2. Now it reads this project's own feed, with a separate feed per variant. Updates are A/B: they install in the background (streaming is supported) and only need a restart.
- **If Install fails right away,** turn off "Stream online updates" in the Updater's settings and try again. Some networks can't reach one of GitHub's download servers, and streaming gives up too quickly; the normal download then picks a working server.
- **A clean flash is needed once,** because this is a new Android version. After that, updates keep your data.

#### Performance and smoothness

- **New power HAL (the Pixel "libperfmgr" one).** It replaces the Qualcomm power HAL, whose boosts and ADPF hint sessions didn't work on this chip. Apps and games that use Android's performance hints now actually get boosted. *Measured against the same build with the old HAL: app launches about 5 % faster; janky frames during cold launches 14.4 % → 11.9 %.*
- **Stronger app launch boost.** For 1.5 s after an app starts, the CPU isn't allowed to drop into its deepest idle state, which stock's launch boost also did. *Cold-starting 12 apps: 7.8 s → 6.4 s in total (18 % faster).* The cost is no deep CPU idle during those 1.5 s.
- **SurfaceFlinger (Android's screen compositor) runs on the big cores.** Before, it mostly ran on the little cores and missed frames. *Opening 16 apps from the launcher, janky frames: 19.0 % → 13.6 % warm, 26.8 % → 12.9 % cold.* Power while opening apps went up about 4 %, which is within noise.
- **Composition prediction is back on.** A setting meant only for newer kernels had turned it off. *App drawer launches, janky frames: 21.4 % → 15.9 %.*
- **Visual effects that force GPU composition are off by default.** The display engine can't round, stretch or blur layers itself, so these effects made the GPU draw whole frames:
  - **Window blur:** "Reduce blur effects" is on by default. You can turn it off in Settings > Accessibility > Color and motion if you want blur. *App drawer, worst frames: 89-109 ms with blur, 28-38 ms without.*
  - **Edge stretch in app open/close animations** is removed, and **app window corners** are square. *GPU-drawn frames in a transition: 54-62 of about 85 → 0.*
  - **Software rounded screen corners** are gone, so the screen corners are no longer masked in black. *GPU-drawn frames over 6 app runs: about 229 → about 114.*
  - **Wallpaper zoom** is off. *Warm app launches: 88-90 GPU-drawn frames over 6 launches → 0.*
  - **Recents cards** have square corners. *Opening and swiping recents: 17-25 GPU-drawn frames → 0.*
- **Touch boosts are stronger.** While you touch and scroll, the big CPU cluster runs at least at 1.75 GHz (the old floor did nothing on the big cores). *Janky frames in Quick Settings, drawer and recents gestures: 2.4-3.1 % → 1.7-1.9 %.* This uses a bit more power for about a second after each touch.
- **SystemUI is kept in RAM.** On phones with slow, worn storage, the first Quick Settings pull after memory pressure could freeze while SystemUI was read back from storage. *Janky frames on a cold Quick Settings pull: 16-17 % → 10-11 %.* It costs about 108 MB of RAM. The core framework files are no longer pinned instead.
- **Storage tuned for older eMMC.**
  - The eMMC now uses the mq-deadline scheduler with writeback throttling. *Reading about 88 MB of system files while something writes in the background: 35-60 s → 12-25 s.*
  - System partitions use the default EROFS cluster size. *Cold reads of all system partitions are about 5.5 % faster.* The images are about 156 MB bigger.
  - After this clean flash, /data compresses app files (apk, so, odex, vdex) with LZ4, so installs and app optimisation write less to storage.
- **System apps are precompiled again.** On 23.2, the precompiled code of 94 system apps went to a partition that is never flashed, so those apps ran without it. *60 system app odex files are now in /system.*
- **More free memory.**
  - Kernel memory accounting per app group is off. *Available memory after 1 h idle: 1940 MB → 2084 MB.*
  - Unused vendor services were removed (about 14 MB of RAM).
  - The pre-started app process pool is off (about 9 MB), with no measurable change in launch times.
- **Scheduler updates.**
  - The kernel uses a 250 Hz tick (was 100 Hz), so busy UI threads move to a big core sooner.
  - The kernel uses uclamp (as on Pixels) instead of SchedTune.
  - Background work may use at most half of a CPU core's capacity, and battery-restricted apps run on two little cores only.
- **Games** get Android's performance hints again (Android 17 had silenced them for games), plus a GPU clock boost when a game frame runs late.
- **Battery Saver** now also caps the big cores at 1.4 GHz and the GPU at 465 MHz.
- **Background app optimisation (dexopt) runs on the little cores,** which keeps the phone cooler while it charges.
- **Faster boot.** Device setup at boot runs in parallel (*the Android runtime starts about 1.1 s earlier*), and a slow battery check at boot now gives up after 0.5 s instead of 2.5 s.

#### Battery and charging

- **Fixed: charging could get stuck on "Not charging"** until the phone was switched off. It happened after a fuel-gauge recovery reset cleared the battery ID. *After the fix, 3 of 3 forced tests and two real overnight resets kept charging.*
- **Charging slows down in cold and heat, like stock.** The kernel never loaded the battery's temperature table, so the phone charged at full current from 0 to 15 °C and from 45 to 60 °C. It now uses 300 mA at 0-5 °C, 900 mA at 5-15 °C, and 1.5 A at 4.1 V at 45-60 °C.
- **USB-PD chargers stay at a fixed 5 V.** With variable voltage (PPS), the two charger chips fought each other and averaged about 1.0 A. *Fixed 5 V on a 25 W PD/PPS charger: 1.80 A steady, slightly cooler.*
- **Both charger chips share the load longer.** The second (parallel) charger chip stays on at the first two thermal levels and takes its share correctly, so the main charger chip runs cooler. This is different from stock, which turns the second chip off early.
- **Fixed a freeze when a warm phone was on the charger.** The battery status, the reboot and the charger could all hang, and the phone ended in a panic.
- **Charger state is shown correctly.**
  - A source that doesn't identify itself (for example a loose cable) is no longer counted as a charger, and the phone no longer claims "Charging wirelessly" (it has no wireless charging).
  - Chargers and cables without USB data identification ("float" chargers) now show as charging instead of "not plugged in". The charge current doesn't change.
- **Restarts no longer break charger readings.** Since 2020, LineageOS restarted all Xiaomi SDM660 phones with a warm reset. On the Mi A2 that erased the charger's calibration (charger temperature read about 87 °C and input current dropped to 75 mA). Every normal restart is now a full hardware reset, like stock.
- **Battery information** in Settings shows the charge cycle count, and battery health is based on the learned capacity.
- **Battery usage estimates** use stock's power profile values, so suspend and CPU cluster power are no longer counted as zero.
- **Deep Doze works.** The motion sensor Android needs for deep Doze had been hidden since 2022, so only light Doze ran.
- **Off-mode charging** (charging while switched off) now uses the AIDL health service required by Android 17. *Tested on a wall charger.*
- **Fixed: the parallel charger's float voltage was never programmed** (a unit mix-up, mV vs µV).

#### Thermal

- **New thermal system, based on the Pixel thermal HAL.** It replaces Qualcomm's thermal-engine. It works from a "skin" temperature computed from two board sensors and aims to keep it at 45 °C by lowering CPU and GPU clocks smoothly.
  - **Much less throttling on the charger.** With stock's rules, a phone idling on the charger was already throttled (little cores capped at 902 MHz, two cores switched off). Now it isn't.
  - *A 25-minute all-core load on a hot charger held the skin temperature at 47.0 °C. The board sensor read 49.9 °C at its peak, against 51.4 °C with stock's rules on the same phone.*
  - Two big cores are switched off only as an emergency brake, at a skin temperature of 47 °C.
  - Charging slows down from about 38 °C (2 °C later than stock). The screen brightness is capped when the phone is hot, as on stock.
  - The phone shuts down at a skin temperature of 58 °C or a battery temperature of 63 °C.
- **Thermal sensors read the right chips.** 20 thermal zones pointed at the wrong temperature sensors, so CPU and GPU throttling followed the wrong readings. This was also wrong on 23.2.

#### Display

- **Auto-brightness uses stock's curve.** The old curve was 2.7-4 times brighter than stock below 10 lux and about 1.7 times brighter indoors, which cost about 30 mA with the screen on. Your learned auto-brightness adjustments may reset once.
- **Darker minimum brightness.** The lowest slider position is about 10 nits (the panel's real minimum) instead of about 25 nits.
- **Colours: "Natural" is the default,** and Settings > Display > Colors lists only Natural and Boosted. The other modes looked the same as Natural. The old Oreo-era colour calibration was dropped, so the panel shows its native colours, as on stock Android 10.
- **Fixed: a hung panel can recover by itself.** If the display stopped responding after a long sleep, the recovery loop kept the screen blank until a reboot. Now it power-cycles the panel. *Tested by forcing a panel failure: it recovers in about 0.7 s.*

#### Audio

- **The stock Xiaomi audio calibration is back.** It includes the Dirac playback tuning for speaker, headphones and USB audio. Before, a calibration from another phone was used, which had none of the Mi A2's tuned recording devices.
  - **Recordings and video sound are back to stock levels.** They were about 7-10 dB quieter than stock.
  - **Mono video records with both mics, like stock.** One-mic, headset and noise-suppressed recordings get proper calibration.
- **Fixed a kernel bug that silently ignored many audio codec settings.** Every value above a certain level was rejected, so recording levels and settings such as the earpiece sidetone never applied.
- **Safe-volume warning** now comes at step 20 of 30 for wired, USB and Bluetooth headphones. Before, headphones were almost silent until you confirmed the warning, and Bluetooth headphones never got a warning.
- **Removed unused audio parts:** FM radio paths (there is no FM app), the screen-off "Hey Google" DSP libraries (they never worked on this ROM, because no sound trigger HAL is built), and decoders that no app could reach.

#### Camera

- **Aperture (the LineageOS camera app) is the camera app.** It replaces GCam Go. Both rear lenses are available, and the second lens is labelled **"Night"** instead of a second "1×".
- **20 MP front camera mode.** In good light, full-resolution front photos (5184x3880) are taken through stock's remosaic library. In the dark, the phone upscales the binned 5 MP frame instead, like stock. Flash shots always use the binned frame, which makes them sharper and gives half the exposure time.
- **5 MP from the front and Night lenses.** Apps that take the largest picture size got 3 MP from these cameras, although the sensors deliver 5 MP (2592x1940).
- **The Night (second rear) lens uses its normal tuning.** It used to run WeChat video tuning for everything.
- **India units use Xiaomi's India camera tuning, like stock.** This mostly changes the front camera. Other units keep the global tuning.
- **Brighter front flash.**
  - The front LED now runs at 150 mA (stock: 90 mA).
  - A false "open circuit" detection no longer dims it to almost nothing. *Front flash photo in a dark room: mean brightness 7 → 24.*
- **Fixed: the camera service crashed when you closed the camera after about 30 minutes in use.**
- **The big CPU cores stay on while you take a photo.** The old setting switched them off for every shot.
- **Not included: the stock Xiaomi camera app.** It was tried, but it only works with the old camera API (HAL1), which Android removed in Android 11, so it crashed on every launch.

#### Video and media

- **VP9 hardware decoding is listed up to 4K at 30 fps,** with 1080p60 and 1440p60 as supported performance points. Before, apps that check performance points were told that 1080p60 and 1440p60 were unsupported.
- **YouTube 4K60 plays in 4K instead of dropping to 480p.** YouTube offers 2160p60 based on the screen size alone, and the video driver used to refuse the stream. A lone decoder may now run above its rated load. It plays, but choppily: *the decoder manages 47-51 fps and the player drops many frames.* 4K at 30 fps and 1440p at 60 fps play smoothly.
- **VP9 reports level 5.0** (4K at 30 fps) instead of 5.1, which matches what the hardware can do.
- H.264 and HEVC keep 4K at 30 fps. Widevine stays Level 3, as on stock.

#### Connectivity

**Wi-Fi**
- **Fewer Wi-Fi wake-ups in standby** on networks whose router announces very short-lived IPv6 routes. As on Pixels with newer kernels, a network whose router lifetime is under 180 s gets no IPv6 default route.
- **Saved WPA2 networks are no longer upgraded to WPA3.** The Wi-Fi firmware can't roam by itself on WPA3, so moving between mesh nodes dropped Wi-Fi briefly. Networks that are WPA3-only still use WPA3.
- **Hotspot fixes and features.**
  - The hotspot settings file had a typo, so most hotspot settings never applied, also on 23.2. The hotspot now offers WPA3, Wi-Fi 5 (802.11ac) and automatic channel selection.
  - Settings shows a Pixel-style **"Extend compatibility"** switch (on: 2.4 GHz only). It replaces a page that listed 6 GHz, which this phone doesn't have.
  - **Fixed: the 2.4 GHz-only hotspot failed to start while the phone's Wi-Fi was on 5 GHz.** It now starts and stays on 2.4 GHz, so older devices can join. Wi-Fi and hotspot share airtime while both run.
  - 2.4 GHz hotspot channels are limited to 1-11, so devices set to the US region can see it.
- **Miracast:** protected (DRM) content can't be cast, because no HDCP library ships. This is now stated to apps correctly.

**Bluetooth**
- The phone's Bluetooth name is **Mi A2** (it showed "Mi A2" with the quote marks).
- Bluetooth audio keeps software encoding (SBC, AAC, aptX, aptX HD), as on 23.2. Moving it to the audio DSP like stock was tried, but the Bluetooth firmware rejects Android's command for it.

**USB**
- **Fixed: USB data stopped working after some USB-C accessories were plugged in,** and the next reboot hung. *Test: switching host mode on and off 20 times. The old kernel deadlocked at the 2nd toggle, the fixed one passed 20 of 20.*
- **USB-C headphones, DACs and OTG keep working after a restart,** thanks to the full hardware reset on restart (see Battery and charging). *Checked: USB-C mode switching works after every restart.*
- **Faster MTP file transfers.** While the phone is in file transfer mode, the transfer service gets a big core. *Downloads 17-21 % faster, uploads 12-13 % faster, slightly less energy per copy.* Nothing changes outside file transfer mode.
- **USB debugging exposes adb only.** It used to also expose Qualcomm's modem diagnostic and serial ports to anyone with a cable.

**Mobile network**
- New SIMs default to **LTE/GSM/WCDMA**. The Mi A2 has no CDMA, so it is no longer set up as a CDMA phone.
- **Data roaming is off by default for new SIMs,** like stock (it was on).
- **The IMS (VoLTE / Wi-Fi calling) app and libraries were updated** to a version built for current Android. The old one called framework functions that Android 17 removed.
- **Removed: the hidden engineering info screen (DeviceInfo).** Opening it would have crashed the phone process on Android 17.
- On **Optus** SIMs (Australia), numbers now go to the modem exactly as dialed. The national number formatting option crashed the old IMS app on Android 17.

**Location**
- **No Wi-Fi scan uploads to Qualcomm.** Qualcomm's cloud Wi-Fi positioning is off, as on stock. GPS is unchanged.
- **The "Assisted GPS" switch now really controls XTRA downloads,** which ran regardless before. The LineageOS default is off, so the first GPS fix can take longer until you turn it on in the location settings.
- **The GPS stack was updated** to a newer, complete Qualcomm location stack from the Zebra helios Android 14 firmware.

#### Fingerprint, sensors and gestures

- **New: fingerprint pocket mode.** While the screen is off and "Prevent accidental wake-up" is on, a covered proximity sensor blocks the fingerprint sensor. *Tested: covered → no unlock, uncovered → unlocks as before.*
- **"Prevent accidental wake-up" (Settings > Display) is on by default.** A double tap in your pocket no longer wakes the screen. *Pocket test passed.*
- **Double tap to wake is off by default.** It keeps the display power rails and the touch controller running while the screen is off. Turn it on in Settings > Display if you want it.
- **Ambient display (Doze) settings were updated** for Android 17: no more "built for an older version of Android" warning, and the current Settings design. Your settings carry over.
- **IR blaster** moved to the new AIDL service (the old one is gone in Android 17), with crash and leak fixes.
- The Goodix fingerprint device node is private to the system again, as on stock.

#### Security and privacy

- **Kernel security fixes.** The kernel already included everything up to Linux 4.19.325, the last 4.19 release (CIP). This build adds fixes for more than 330 known vulnerabilities (CVEs) that came out after that, including:
  - **f2fs** (the /data filesystem), brought up to the Linux 6.1 fix level (about 180 commits).
  - The **Wi-Fi driver's beacon parser**, which could be attacked over the air without connecting.
  - The **DSP (FastRPC) and GPU drivers**, which any app can reach.
  - The **networking, Bluetooth, keyring and memory-management** code.
- **Kernel control-flow integrity (CFI) is on.** It blocks a common class of kernel exploits. No CFI failures showed up in any test.
- **GPU hardening is on.** Newer GPU microcode lets the kernel enable a GPU protection that had been off since 2020.
- **SELinux develop mode is off** in release kernels (it was on through a kernel default). SELinux stays enforcing.
- **Debug-only options can't leak into release builds** (insecure adb is refused at build time; the modem diagnostic device is only allowed on debug builds).
- **Database writes are safe again.** An old setting turned off forced writes for every database outside the system server (contacts, messages, call log, media, apps), so a crash or a dead battery could lose recent data. Android's defaults now apply.
- Encryption is unchanged: file-based encryption v2 (AES-256-XTS) plus metadata encryption.

#### Stability and other fixes

- **Fewer wasted reads at boot.** dm-verity read past the end of its hash tree, which caused about 100,000 failed reads per boot. Verification itself is unchanged.
- **Fixed a memory-accounting bug** in the kernel path that Android's garbage collector uses (also sent to LineageOS).
- **Vendor components updated.** Many Qualcomm vendor components were updated to 2025 builds from the Zebra helios Android 14 firmware (also SDM660): the Adreno graphics driver, display and HDR libraries, audio/DSP, sensors, radio, Bluetooth and Wi-Fi helpers, keymaster and gatekeeper. They were tested function by function. The camera core, video codecs, IMS and display HAL stay on the versions that worked best.
- **Unused vendor services removed.** Among them, a location daemon ran a 20-second GPS search every 30 minutes, and an IFAA/payment service ran all the time. Their firmware isn't on the phone, so neither could ever work.

#### Removed or changed features (and why)

| Change | Why |
| --- | --- |
| **64-bit apps only** | No second 32-bit app runtime, which saves memory. Old apps with only 32-bit native code won't install or run. |
| **Aperture replaces GCam Go** | One camera app that supports both rear lenses, the 20 MP front mode and the camera gesture. |
| **Stock Xiaomi camera app: not included** | It only supports the camera API (HAL1) that Android removed, so it crashed on every launch. |
| **Window blur off by default** | It makes the GPU draw every frame. Turn "Reduce blur effects" off to get blur back. |
| **Square window corners, no rounded screen corners, no edge stretch, no wallpaper zoom, square recents cards** | Each of these forces the GPU to compose whole frames. With them off, transitions run on the display engine. |
| **Double tap to wake off by default** | It keeps the display and touch hardware powered while the screen is off. |
| **Colour modes: Natural (default) and Boosted only** | The other modes looked the same as Natural. |
| **Data roaming off by default** | Like stock. Data no longer runs abroad without asking. |
| **Assisted GPS (XTRA) off by default** | The switch now really works, and LineageOS defaults it to off. |
| **No automatic WPA3 upgrade of saved WPA2 networks** | Avoids Wi-Fi drops when roaming between mesh nodes. |
| **Hidden engineering info screen (DeviceInfo) removed** | It would crash the phone process on Android 17. |
| **Screen-off "Hey Google" DSP libraries, FM paths, IFAA/Soter/TUI services removed** | Nothing on this ROM could use them. |


### Android 17 / LineageOS 24 changes

For everything that changed in Android 17 and LineageOS 24 itself, see the official LineageOS changelog: https://lineageos.org/Changelog-32/

## Known issues

- Widevine DRM is Level 3, the same as stock.
- 64-bit apps only: old 32-bit-only apps don't install or run.
- YouTube 2160p60 (4K at 60 fps) plays, but not smoothly: the video hardware is rated for 4K at 30 fps. 4K at 30 fps and 1440p at 60 fps play smoothly.
- The stock Xiaomi camera app is not included (it crashes on Android 17); the camera app is Aperture.
- GApps: not Play Store certified.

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
