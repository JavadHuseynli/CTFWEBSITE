# IT Kafedra CTF Challenge

🎯 **6 səviyyəli Capture The Flag (CTF) yarışması**

## 📋 Haqqında

Bu CTF yarışması IT təhlükəsizliyi üçün hazırlanmış 6 səviyyəli interaktiv təlim platformasıdır. Hər səviyyə müxtəlif kibertəhlükəsizlik konsepsiyalarını əhatə edir.

## 🚀 Başlamaq

1. `index.html` faylını brauzerinizdə açın
2. Ardıcıl olaraq hər səviyyəni tamamlayın
3. Hər səviyyədən əldə etdiyiniz açarları növbəti səviyyələrdə istifadə edin

## 🎮 Səviyyələr

### 🔐 Level 1: Base64 Dekriptasiya
**Məqsəd:** İki şifrələnmiş faylı dekript edin və secret key-i əldə edin

**Öyrənilən:**
- Base64 encoding/decoding
- Şifrələmə əsasları

**Həll:**
- `secret_file_1.txt`: `SVQga2FmZWRyYXNpIGh1Y3VtIG9sYWNhcSE=`
  - Dekript: "IT kafedrasi hucum olacaq!"
- `secret_file_2.txt`: `U0VDUkVUX0tFWTogSEFDS0VSODg3N0RFRkVOU0U=`
  - Dekript: "SECRET_KEY: HACKER8877DEFENSE" ✅

---

### 💻 Level 2: Komanda İcra Sistemi
**Məqsəd:** Secret key ilə terminala giriş edin və bayrağı tapın

**Öyrənilən:**
- Terminal komandaları
- Fayl sistemi naviqasiyası
- İcazə sistemi

**Giriş:** `SECRET_KEY: HACKER8877DEFENSE`

**Faydalı komandalar:**
```bash
ls -la              # Bütün faylları göstər (gizli fayllar daxil)
cd /home/admin/confidential
cat flag.txt        # Bayrağı oxu
```

**Bayraqlаr:**
- 🚩 `FLAG{COMMAND_EXECUTION_MASTER_2024}`
- 🔑 Auth Token: `SEFDSzVSODg3N0RFRkVOU0U=`

---

### 🔐 Level 3: OAuth/Auth Sistemi
**Məqsəd:** İki mərhələli autentifikasiya: Authentication və Authorization

**Öyrənilən:**
- OAuth 2.0 flow
- Authentication vs Authorization
- Token-based authentication

**Addımlar:**
1. **Authentication:** `SECRET_KEY: HACKER8877DEFENSE`
2. **Authorization:** Auth Token-i daxil edin (Level 2-dən)
3. Server shutdown əmrini icra edin

**Bayraqlаr:**
- 🚩 `FLAG{OAUTH_AUTHORIZATION_MASTER_2024}`

---

### 🔍 Level 4: Google Dorking
**Məqsəd:** Google search operatorları ilə həssas məlumatları tapmaq texnikasını öyrən

**Öyrənilən:**
- Google Dork operatorları
- Advanced search techniques
- Information gathering
- Defensive security awareness

**Tapşırıqlar:**
1. PDF faylları tap: `site:example.com filetype:pdf confidential`
2. Admin panelləri: `inurl:admin intitle:login`
3. Açıq direktoriyalar: `intitle:"index of" .sql`
4. .env faylları: `ext:env password`
5. Database dumps: `filetype:sql intext:username intext:password`

**Açarlar:**
- 🔑 Master Search Key: `DORK_MASTER_KEY_789`
- 🚩 `FLAG{GOOGLE_DORK_MASTER_2024}`

**Müdafiə tədbir ləri:**
- robots.txt ilə həssas direktoriyaları blokla
- Həssas faylları public-də saxlama
- Directory listing-i deaktiv et
- Mütəmadi olaraq `site:yourdomain.com` yoxla

---

### ⚡ Level 5: Root Shell Access
**Məqsəd:** Root parolu ilə sistemə daxil olun və gizli konfiqurasiya tapın

**Öyrənilən:**
- Root access
- Linux fayl sistemi
- Gizli fayl axtarışı
- Bash history analysis

**Giriş:** `admin_pass_2024` (Level 2-dən .hidden/secret_info.txt)

**Həll yolu:**
```bash
cat /root/.bash_history     # Tarixçəyə bax
cd /etc/system.d
ls -la                       # Gizli faylları gör
cat .flag_config            # Bayrağı oxu
```

**Əmrlər:**
- `ls -la` - Gizli faylları göstər
- `cat` - Fayl məzmunu
- `find` - Fayl axtar
- `grep` - Mətn axtar
- `pwd` - Cari direktoria

**Açarlar:**
- 🔑 Master Key: `ULTIMATE_ACCESS_KEY_456`
- 🚩 `FLAG{ROOT_COMMAND_EXECUTION_MASTER_2024}`

---

### 👑 Level 6: Final Boss - Master Admin Panel
**Məqsəd:** Bütün əvvəlki açarları toplayıb master panelə giriş əldə edin

**Tələb olunan açarlar:**
1. `SECRET_KEY: HACKER8877DEFENSE` (Level 1)
2. `FLAG{COMMAND_EXECUTION_MASTER_2024}` (Level 2)
3. `FLAG{OAUTH_AUTHORIZATION_MASTER_2024}` (Level 3)
4. `DORK_MASTER_KEY_789` (Level 4)
5. `ULTIMATE_ACCESS_KEY_456` (Level 5)

**Final Bayraq:**
- 🏆 `FLAG{CTF_MASTER_HACKER_2024_COMPLETE}`

---

## 📊 Ümumiləşdirmə

### Toplam Nailiyyətlər:
- ✅ 6/6 Level tamamlandı
- ✅ 6 Bayraq toplandı
- ✅ 5 Açar əldə edildi
- ✅ 100% Uğur

### Öyrənilən Texnologiyalar:
- 🔐 Kriptoqrafiya (Base64)
- 💻 Linux komandaları
- 🔑 Authentication/Authorization
- 🛡️ OAuth 2.0
- 🔍 Google Dorking / OSINT
- ⚡ Root sistem girişi
- 🎯 CTF metodologiyası

### Əldə Edilən Achievements:
1. 🔓 **Dekriptasiya Master** - Base64 şifrələməsini qırdınız
2. 💻 **Komanda İcraçısı** - Terminal sistemə tam giriş
3. 🔐 **OAuth Hacker** - İki mərhələli autentifikasiyanı bypass
4. 🔍 **Google Dork Expert** - Advanced search operatorlarını mənimsədiniz
5. ⚡ **Root Shell Master** - Root səviyyəli sistem girişi
6. 👑 **CTF Champion** - Bütün səviyyələri tamamladınız!

---

## 🛠️ Texniki Detallar

**İstifadə olunan texnologiyalar:**
- HTML5
- CSS3 (Animations, Gradients)
- JavaScript (Vanilla JS)
- Client-side execution (Server tələb olunmur)

**Xüsusiyyətlər:**
- 📱 Responsive dizayn
- ⚡ Real-time validation
- 🎨 Hacker-themed UI
- 🎭 İnteraktiv terminal simulyasiyası
- 🔄 Progressive difficulty
- 🎯 Educational hints system

---

## 🎓 Təlim Məqsədi

Bu CTF aşağıdakıları öyrətmək üçün hazırlanmışdır:
1. **Təhlükəsizlik konsepsiyaları** - Praktiki tətbiq
2. **Problemin həlli** - Analitik düşüncə
3. **Terminal bacarıqları** - Linux komandaları
4. **Kripto əsasları** - Şifrələmə/Deşifrələmə
5. **Auth mexanizmləri** - OAuth, Token-based auth
6. **OSINT texnikaları** - Google Dorking
7. **Sistem təhlükəsizliyi** - Root access və müdafiə

---

## 🛡️ Defensive Security Notes

### Google Dorking-dən müdafiə:
- ✅ robots.txt düzgün konfiqurasiya edin
- ✅ .env, .git, .sql kimi faylları heç vaxt public-də saxlamayın
- ✅ Directory listing-i disable edin (Apache/Nginx)
- ✅ Həssas faylları authentication arxasında qoyun
- ✅ Mütəmadi olaraq `site:domain.com` ilə yoxlayın

### Terminal Security:
- ✅ Minimum privilege principle tətbiq edin
- ✅ Root girişi məhdudlaşdırın
- ✅ SSH key-based authentication istifadə edin
- ✅ Firewall və port filtering konfiqurasiya edin

### Authentication Best Practices:
- ✅ OAuth 2.0 və ya OpenID Connect istifadə edin
- ✅ Multi-factor authentication (MFA) aktiv edin
- ✅ Token expiration və refresh məkan izmləri tətbiq edin
- ✅ Rate limiting və brute-force protection

---

## 🎯 Sürətli Bələdçi

**Birinci dəfə istifadə edənlər üçün:**
1. `index.html` açın
2. Level 1-dən başlayın
3. Hər səviyyədə əldə etdiyiniz açarları yazıb saxlayın
4. Hint sistemindən istifadə edin
5. Ardıcıl olaraq 6 səviyyəni tamamlayın

**Təcrübəli istifadəçilər üçün:**
- Bütün flags:
  - L1: `SECRET_KEY: HACKER8877DEFENSE`
  - L2: `FLAG{COMMAND_EXECUTION_MASTER_2024}`
  - L3: `FLAG{OAUTH_AUTHORIZATION_MASTER_2024}`
  - L4: `FLAG{GOOGLE_DORK_MASTER_2024}` + `DORK_MASTER_KEY_789`
  - L5: `FLAG{ROOT_COMMAND_EXECUTION_MASTER_2024}` + `ULTIMATE_ACCESS_KEY_456`
  - L6: `FLAG{CTF_MASTER_HACKER_2024_COMPLETE}`

---

## ⚠️ Qeyd

Bu platforma **yalnız təhsil məqsədi** üçündür. Real sistemlərə qarşı icazəsiz istifadə qanunsuzdur və etik deyil!

**Etik Hacking Prinsipləri:**
- 🔒 Yalnız öz sistemlərinizdə test edin
- 📜 İcazə olmadan heç vaxt real hədəflərə hücum etməyin
- 🎓 Öyrəndiklərinizi defensiv təhlükəsizlik üçün istifadə edin
- 🤝 Responsible disclosure practice tətbiq edin

---

## 📝 Müəllif

IT Kafedra CTF Challenge 2024

**Version:** 2.0 (6 Levels)

**Last Updated:** 2024

---

**Uğurlar! 🚀**

Hər hansı sual və ya problem olduqda sistemin hint sistemindən istifadə edin.
