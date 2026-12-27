# Panduan Build & Update APK Sounding BMHB lewat GitHub

Aplikasi ini sudah dikonfigurasi agar bisa di-build otomatis menjadi **`Sounding-BMHB.apk`** di GitHub Actions dan **bisa di-update langsung tanpa uninstall** (data lokal tetap aman).

## 1. Kenapa APK Bisa Update Tanpa Uninstall?
Android mengizinkan update menimpa aplikasi lama hanya jika **3 syarat** ini terpenuhi:
1. **`applicationId` selalu sama:** `id.bmhb.sounding` (sudah dikunci di `capacitor.config.json`).
2. **`versionCode` selalu naik:** Otomatis dihitung oleh GitHub Actions (`100 + nomor run`).
3. **Keystore tanda tangan selalu sama:** Disimpan sekali saja di GitHub Secrets.

## 2. Siapkan Keystore Tetap (Cukup 1 Kali)
Jalankan perintah ini di komputer (yang sudah terpasang Java JDK):

```bash
keytool -genkey -v -keystore bmhb-release.jks -keyalg RSA -keysize 2048 -validity 10000 -alias bmhb
```

Simpan file `bmhb-release.jks` di tempat aman (**jangan di-upload ke repository publik**), lalu ubah ke Base64:
- **Linux / macOS:** `base64 -w 0 bmhb-release.jks` (macOS: `base64 -i bmhb-release.jks | tr -d '\n'`)
- **Windows PowerShell:** `[Convert]::ToBase64String([IO.File]::ReadAllBytes("bmhb-release.jks"))`

Lalu buka repository GitHub Anda → **Settings → Secrets and variables → Actions → New repository secret**, tambahkan 4 secret berikut:
- `ANDROID_KEYSTORE_BASE64` → hasil Base64 di atas
- `ANDROID_KEYSTORE_PASSWORD` → password keystore
- `ANDROID_KEY_ALIAS` → `bmhb`
- `ANDROID_KEY_PASSWORD` → password key

## 3. Install & Update di HP Android
1. Push perubahan ke branch `main` di GitHub (otomatis menjalankan workflow **Build & Release Android APK**).
2. Buka menu **Releases** di halaman `github.com` repository Anda.
3. Unduh **`Sounding-BMHB.apk`** lalu tap untuk install.
4. Untuk versi berikutnya: cukup unduh **`Sounding-BMHB.apk`** terbaru dan langsung tap install — **tidak perlu uninstall aplikasi lama**.

## 4. Buka di Komputer (File HTML Mandiri)
1. Buka aplikasi → tab **⚙️ Pengaturan** (masukkan password).
2. Pada kartu **💻 Buka di Komputer (Download HTML)**, tekan **Download HTML (Komputer)**.
3. Buka file `.html` hasil unduhan di Chrome/Edge komputer — tampilan desktop otomatis aktif.
