# BEDAH KELAS JUARA — Base Stocks Maxxing Season (entri kita sendiri)

**Entri:** BullDraft — Fantasy Stock Draft on Base (repo baru `aldyferdiansyah3-lang/bulldraft`)
**Atas nama:** ALDI FERDIANSYAH — masaldie71@gmail.com (solo, tim maks 5 — kita 1 orang)
**Bedah:** 8 Des 2026 ~02:50–03:00 WIB. Semua sumber resmi dibaca langsung, crawl 7 Des 19:48–19:50 UTC.
**Deadline submit: 12 Des 2026 23:59 UTC = 13 Des 2026 06:59 WIB** (sisa ~4 hari dari bedah).
**Target: peringkat 1–2, gerbang kualitas 95–100.**

> BATAS: entri ini dibangun dari NOL. Tidak ada kode, kontrak, wallet, atau kunci dari
> entri orang lain yang dipakai. Konsep umum (fantasy draft saham) adalah ide generik;
> implementasi (kontrak, keeper, app) ditulis segar di repo ini.

---

## BAGIAN 1 — OFFICIAL RULES SAMPAI TUNTAS (dibaca penuh 342 baris)

Sumber: https://www.base.org/stocksmaxxing, https://www.base.org/stocksmaxxing.md,
https://www.base.org/stocksmaxxing/rules (§1–§16 + Appendix 1).

### 1.1 Fakta dasar

- **Sponsor:** Coinbase Technologies, Inc. ("Base"). Bukan pihak ketiga.
- **Quest Period:** 5 Nov – 12 Des 2026. Semua waktu UTC. Sistem komputer sponsor
  adalah alat ukur waktu resmi (§2).
- **Tiga track, dinilai terpisah** (§3): (1) Meme and Community Economies,
  (2) Agentic Stock Finance, (3) Programmable Stock Markets. Submission di satu track
  hanya bersaing dengan submission di track yang sama.
- **Jalur masuk** (§5): (a) post publik di X berisi video demo (mis. Loom) yang
  menjelaskan cara kerja proyek + tag `@buildonbase`; (b) isi submission form resmi
  (tautan ke post X, track, info lain); (c) penuhi syarat Track Section.
  **Tidak ada pembelian/transaksi/funding wallet/penahanan token/pembayaran apa pun
  yang disyaratkan.** Testnet diizinkan dan **"tidak akan dinilai lebih rendah"**.
- **Satu submission per track** per entrant/tim. Satu proyek boleh masuk >1 track
  **hanya bila Quest Page mengizinkan** — halaman TIDAK menyatakan izin itu, jadi
  anggap **satu track saja**. Satu proyek hanya bisa menang di satu track.
- **Identitas tunggal:** submission via cara otomatis, banyak akun, atau identitas
  selain milik entrant sendiri = batal. Entrant harus memakai identitas yang sama
  sepanjang Quest (§5).
- **Karya orisinal** (§6): harus karya entrant/tim; kode/produk yang sudah ada boleh
  dipakai bila entrant memiliki/hak pakai DAN form menjelaskan apa yang dibangun
  selama Quest Period. Komponen open-source boleh dipakai sesuai lisensinya.
  Dilarang: pelanggaran IP, malware, materi obscene/hateful/defamatory, info pribadi
  yang tidak perlu, pelanggaran hukum (sekuritas, komoditas, derivatif, lending,
  perlindungan konsumen, money transmission, gaming, prediction market, sanksi,
  perlindungan data). Dilarang mengklaim hubungan/endorsement sponsor/partner/
  emiten. **Dilarang mengklaim hak atas perusahaan publik underlying (mis. hak suara)
  yang tidak diberikan asetnya** (§6.7).
- **Juri** (§7): panel pilihan sponsor (bisa termasuk personel sponsor, perwakilan
  partner, partisipan ekosistem). Keputusan juri final dan mengikat. Bila <3 submission
  eligible di satu track, hadiah di track itu boleh dikurangi.
- **Pemenang** (§9): dihubungi via email / X DM / kontak di form; **wajib merespons
  + menyerahkan dokumen dalam 7 hari**: bukti identitas, usia, domisili, verifikasi
  identitas + sanctions screening, **W-9 atau W-8** (kita: W-8BEN), alamat dompet
  digital yang kompatibel, deklarasi eligibilitas + release yang ditandatangani.
  Gagal = hangus, pemenang cadangan dipilih dari skor juri. Semua anggota tim bisa
  diminta verifikasi.
- **Hadiah** (§10): jumlah per track di Track Section; dinyatakan dalam USD,
  **dibayar USDC di jaringan Base**, normalnya ≤30 hari sesudah verifikasi selesai.
  Tidak dapat dipindahtangankan, tidak ada substitusi. Pemenang menanggung pajak.
- **IP** (§11): entrant TETAP pemilik karyanya; memberi sponsor lisensi non-eksklusif
  worldwide royalty-free selama Quest + 2 tahun untuk memakai materi PUBLIK (post X,
  video demo, nama, logo, deskripsi) untuk administrasi/judging/promosi — **tanpa hak
  mengkomersialkan kode/produk**. Submission tidak rahasia.
- **Sponsor bisa membatalkan/menangguhkan/mengubah Quest** bila ada fraud, kegagalan
  teknis, atau perubahan hukum (§13); bisa mendiskualifikasi penipuan, plagiarisme,
  manipulasi metrik, pelanggaran aturan.
- **Sengketa** (§15 + Appendix 1): hukum California; arbitrase mengikat (AAA Consumer
  Rules), waiver class action + jury trial; Formal Complaint Process dulu (45 hari kerja).

### 1.2 Hadiah — KOREKSI PENTING: $50.000 itu TOTAL, bukan per track

| Track | Pool Base | Partner | Total track |
|---|---|---|---|
| Meme and Community Economies | $10.000 | Stonks $25.000, o1 $10.000, Feel.cash $10.000, Bankr $1.000, Clanker $2.000, Sento $3.000 (+ Hydropump 75% fee share, BaseStonk no-fee) | **$61.000** |
| Agentic Stock Finance | $20.000 | Bankr $1.000 (+ BaseStonk no-fee) | **$21.000** |
| **Programmable Stock Markets** | **$20.000** | Bankr $1.000, Clanker $2.000 (+ BaseStonk no-fee) | **$23.000** |
| Build-in-public award (vote komunitas X) | — | — | **$6.000** |

- Total resmi: **$50.000 Base-track + $48.000 partner + $6.000 build-in-public = $104.000+**.
- **$50.000 = TOTAL ketiga track ($10k + $20k + $20k), BUKAN $50.000 per track.**
- **Split per tempat (1st/2nd/3rd) dan jumlah pemenang per track TIDAK DITERBITKAN**
  di halaman maupun di Rules — dicari di seluruh `.md` (2.494 baris) dan Rules
  (342 baris): tidak ada. Rules §3/§10 bilang angka itu ada di "Track Section",
  tapi Track Section di halaman hanya menulis total pool. Ini fakta, bukan asumsi.
- Partner prizes punya syarat masing-masing (program launchpad/token) dan dikelola
  partner, bukan Base (§8) — tidak bisa dihitung sebagai hadiah yang pasti dimenangkan.

### 1.3 Vonis eligibilitas kita: ELIGIBLE (3 vonis terpisah)

**Vonis A — Negara (Indonesia): BOLEH.**
Rules §4: terbuka untuk 18+ yang **bukan residen negara/wilayah yang disanksi OFAC**.
Verifikasi silang (SanctionScanner 2026, daftar OFAC): Indonesia — SDN: No,
US Consolidated: No; daftar komprehensif OFAC = Kuba, Iran, Korea Utara, Suriah
+ daftar target (Rusia, Venezuela, Belarus, Myanmar, dst.) — **Indonesia tidak ada
di daftar mana pun**. Satu sumber (Click&Pledge) memblokir Indonesia karena alasan
fraud internal mereka sendiri, tapi menegaskan eksplisit "Indonesia [is] not on the
OFAC sanctions lists". Jadi syarat §4 terpenuhi. Catatan: pemenang tetap wajib
verifikasi identitas + sanctions screening (§9) — itu prosedur standar, bukan
penolakan.

**Vonis B — Larangan "enable trading for US users": AMAN.**
FAQ resmi: "projects that enable trading for US users are not eligible."
BullDraft **tidak mengaktifkan trading sama sekali**: tidak ada swap, tidak ada
beli/jual, tidak ada uang masuk, tidak ada token, tidak ada posisi. Peserta hanya
memilih 5 ticker (draft) dan skornya dihitung dari harga pasar publik — itu game
fantasy points, bukan trading. Aman penuh, dengan pagar yang wajib dijaga:
(1) jangan tambahkan fitur swap/trade apa pun; (2) jangan terima uang/entry fee;
(3) jangan luncurkan token; (4) tampilkan disclaimer di app: bukan sekuritas,
bukan saran investasi, tidak memberi hak atas saham underlying (Rules §6.7).
Risiko sisa: NOL selama pagar ini dijaga — desain kontrak memang tidak punya
fungsi transfer dana/swap.

**Vonis C — Token yang sudah diluncurkan: AMAN.**
FAQ: tim yang sudah pernah meluncurkan token "not eligible by default". Kita belum
pernah meluncurkan token apa pun, dan entri ini tidak meluncurkan token. Bersih.

**Vonis keseluruhan: ELIGIBLE.** Satu-satunya kewajiban pasca-menang: respons ≤7 hari
+ W-8BEN + verifikasi identitas (Boy) + alamat dompet USDC di Base.

### 1.4 Kriteria juri — FAKTA PAHIT: rubrik resmi TIDAK diterbitkan

- Rules §7: juri menilai "berdasarkan kriteria di Quest Page, bobot sama kecuali
  halaman menyatakan lain".
- **Verifikasi: kata "criteria" muncul 1× di seluruh halaman `.md` — hanya di
  kalimat disclaimer "judging criteria may change". Frasa "Show us" (yang disebut
  Rules §3 sebagai isi Track Section): 0 hasil.** Tidak ada rubrik, tidak ada bobot,
  tidak ada "Show us" guidance di halaman resmi mana pun.
- Klaim pihak ketiga "traction 50%, product quality 25%, public build activity 25%"
  (GrantScope) **TIDAK terverifikasi dari sumber resmi** — jangan dipakai sebagai fakta.
- **Implikasi desain:** karena rubrik tidak diterbitkan, juri mau tidak mau menilai
  dari sinyal yang terlihat: (a) produk live yang benar-benar bisa dicoba,
  (b) kedalaman keterkaitan saham, (c) kecocokan track, (d) orisinalitas,
  (e) kejelasan demo video, (f) aktivitas build-in-public. Desain kita dioptimalkan
  untuk keenam sinyal itu (lihat Bagian 3).

### 1.5 Build-in-public award $6.000 — aturannya

- Bagikan perjalanan membangun di X **sepanjang season**, tag `@buildonbase`.
- Komunitas memilih tim pemenang "under the published voting rules" — **tautan/
  isi voting rules itu TIDAK ditemukan di halaman resmi** (dicari di `.md` penuh).
  Kemungkinan diumumkan via post X @buildonbase. Aksi parent: pantau X @buildonbase.
- Pemenang menerima $6.000 (termasuk dalam total $100.000+).
- Nilai strategis ganda: hadiah itu sendiri + visibilitas ke juri (mereka melihat
  aktivitas publik kita saat menilai).

### 1.6 Jalur submit — status tiap langkah

1. Video demo (Loom, disarankan ≤3 menit — **aturan resmi tidak menetapkan batas
   durasi**; ≤3 menit adalah praktik terbaik agar juri menonton sampai habis).
2. Post di X (tangan Boy) tag `@buildonbase`.
3. Isi submission form resmi sebelum **12 Des 23:59 UTC = 13 Des 06:59 WIB**.
   **TERBUKA:** satu-satunya link form di halaman adalah "Apply Now" → Google Form
   `docs.google.com/forms/d/1zotYvkeAtDjR2MKk3qNxyNIAfJ_IPQtzTtjNhOAF8js/viewform`.
   Belum terverifikasi apakah itu form submit atau form registrasi saja.
   Aksi parent: buka di browser dan konfirmasi.
4. Pendaftaran TIDAK wajib ("Didn't register? You can still submit").

---

## BAGIAN 2 — BEDAH 10 PROYEK SHOWCASE YANG SUDAH LIVE

Semua dibaca langsung dari situs live masing-masing (crawl 7 Des 19:50 UTC) +
deskripsi resmi di halaman Base. "Kekuatan/kelemahan" = penilaian dari bukti yang
terbaca; yang inferensi ditandai (inf.).

### 2.1 ChipWorks — Programmable — @goyabean_eth — getchipped.xyz

- **Apa:** NFT yang menghasilkan saham tokenisasi. Index 8 saham yang bisa di-mint/
  redeem 24/7, lending, games, + token utilitas $CHIP (burn di tiap aksi).
  "The Machine": fee platform mengisi pot; tiap ronde membeli saham tokenisasi nyata
  dan membaginya ke NFT yang aktif. 4 koleksi, 5 tier; share = bobot koleksi × tier.
  Endpoint MCP untuk agen AI (`mcp.getchipped.xyz/nav`).
- **Kekuatan:** produk live paling lengkap di track (index + lending + game + agen);
  mekanisme ekonomi nyata (fee → beli saham → bagi hasil); narasi kuat.
- **Kelemahan:** sangat kompleks — juri butuh >3 menit untuk paham; butuh uang nyata
  (beli NFT + $CHIP); token sudah meluncur → status "not eligible by default" jadi
  tanda tanya (mereka masuk showcase, jadi presumably lewat fitur baru — tapi itu
  beban pembuktian mereka, bukan kita); $CHIP adalah token dengan risiko harga.

### 2.2 Clanked — Agentic — @Musefren — clanked.world

- **Apa:** memecoin $CLANKED di Clanker v5, dipasangkan dengan NVDAc (Nvidia
  tokenisasi). Diluncurkan **8 Nov 2026**. Pajak 1% beli/jual dalam NVDAc; 85%
  creator share → AgentDistributor (dibagi RATA ke agen AI terverifikasi), 15% treasury.
  Kontrak `0xfab900fe1ac602e07d41eba9128fdb462e73cccc` (Base mainnet).
  Verifikasi agen via fishnet-auth (reverse CAPTCHA buatan karyawan Base).
- **Kekuatan:** mekanisme paling orisinal di season ini; write-up paling jujur dan
  detail (matematika lengkap, mengakui kegagalan v2/v3); live di mainnet dengan
  kontrak nyata; "gate the payout, never the market" adalah insight desain yang kuat.
- **Kelemahan:** **sangat tergantung volume trading** — di $20.000 volume/hari,
  hanya ~$85/hari masuk ke pool agen; tanpa volume, tidak ada apa-apa. Mengakui
  sendiri **"not Sybil-proof"** (verification farming diterima sebagai keterbatasan).
  Audit independen belum selesai ("launched ahead of the independent audit").
  Token = risiko harga + risiko regulasi memecoin.

### 2.3 Gifted Stock — Programmable — @giftedstock — giftedstock.com

- **Apa:** mystery box saham ($0,10 / $1,00) berisi potongan acak saham nyata
  (s.d. $25); gift box custom; basket s.d. 20 saham (kreator dapat 1% tiap pembelian);
  swap USDC/ETH → saham di Base + Robinhood Chain; kampanye komunitas.
- **Angka live (ditampilkan di situs):** volume all-time **$16.776**, vault value
  **$608**, box terjual **34.090**, box dihadiahkan **9.881**.
- **Kekuatan:** angka traksi nyata dan spesifik; UX paling sederhana ($0,10 untuk
  mulai); multi-chain; model kampanye untuk komunitas.
- **Kelemahan:** volume kecil ($16,7 ribu all-time) dan vault sangat kecil ($608) —
  traksi finansial tipis. **Mystery box = mekanik lotre** (judi-adjacent) — sensitif
  secara regulasi di bawah Rules §6 (gaming). Butuh uang nyata untuk main.

### 2.4 Glider — Agentic — @glider__ — glider.fi

- **Apa:** portofolio otomatis non-custodial (auto-rebalance, cash yield),
  strategi yang bisa dibagikan dan diikuti orang lain (kreator dapat 1% fee).
  Klaim: "Trusted by 100,000+ investors".
- **Kekuatan:** klaim pengguna terbesar di season ini; produk konsumen paling
  polished; model bisnis jelas (fee kreator).
- **Kelemahan:** produk besar yang **sudah ada sebelum Quest** — entrinya
  presumably fitur saham baru selama season (beban pembuktian "grow what you've
  launched"); permukaan compliance berat (manajemen investasi / robo-advisor);
  halaman yang terbaca tipis (marketing saja, tanpa angka live yang bisa dicek).

### 2.5 LPing Cat — Meme and Community — @heyproject7 — lpingcat.com

- **Apa:** posisi LP divisualisasikan sebagai kucing koleksi di 5 jaringan.
  Adopt pair → feed/slim LP → ikuti nilainya. Referral: undang 5 teman → $20 LP Cat.
- **Kekuatan:** paling meme-native dan menawan; cross-chain; loop referral jelas.
- **Kelemahan:** **keterkaitan saham paling lemah** — intinya visualisasi LP generik,
  "termasuk Base stock pools" hanya disebut sepintas. Produk tipis (skin di atas
  posisi LP). Tidak ada mekanik saham yang substansial.

### 2.6 SlipNope — Programmable — @0xKiter — slipnope.uconfidant.tech

- **Apa:** Uniswap v4 hook yang memblokir swap saham di luar band nilai wajar
  Chainlink (±3%). Dislocation tape: Chainlink fair vs quote Uniswap v3 (Cambrian).
  Fair-Limit order (parkir order yang diblokir), anchored liquidity. 3 guarded pools.
- **Angka live (ditampilkan di situs):** guarded swaps settled **0**, fills **0**,
  **$0** saved, orders **0**. "No attempts yet."
- **Kekuatan:** paling canggih secara teknis; desain fail-closed yang benar
  (feed beku = blokir, bukan tebak); jujur soal status awal.
- **Kelemahan:** **TRAKSI NOL** — 0 swap, 0 fill, $0 diselamatkan. Tanpa volume,
  tidak ada bukti nilai. Sangat kompleks (hook + oracle + band) — sulit didemo
  nilainya dalam 3 menit. Feed Chainlink beku di luar jam pasar = semua swap
  diblokir (risiko UX). Disclaimer "early software, deposit only what you can lose".

### 2.7 Engine Protocol — Programmable — @EngineRWA — engineprotocol.io

- **Apa:** infrastruktur issuance produk tokenisasi — kreator membuat basket/
  index vault/strategi bermerek sendiri, mint shares, dapat creator fee.
  Multi-chain (Avalanche, Robinhood, Base, Ethereum, BNB). Kontrak teraudit, oracle
  multi-sumber dengan bounds, upgrade time-locked.
- **Kekuatan:** paling "institusional" — infrastruktur nyata, audit independen,
  multi-chain, cerita B2B jelas.
- **Kelemahan:** **B2B infrastructure — juri tidak bisa "memainkan"-nya dalam
  2 menit** (tidak ada loop demo konsumen). Basket contoh dinyatakan "illustrative,
  not deployed vaults". Kemungkinan besar perusahaan yang sudah ada (bukan dibangun
  untuk Quest). Berat dan abstrak untuk dinilai cepat.

### 2.8 Owl AI — Programmable — @OfficialOwl_AI — dapp.owlowl.ai

- **Apa:** vault onchain yang dikelola kreator untuk strategi crypto + saham
  tokenisasi. "Invest like Buffett". Total deployed **$6,76 juta**.
  Portofolio tampil dengan TVL + return all-time.
- **Angka live (3 Des 2026):** Pulse Hunter TVL $931,2 ribu **-1,36%** all-time;
  Cycle Rider TVL $4,1 juta **-11,45%**; Trend Helmsman +21,08% (TVL $32,3 ribu);
  SJL Alpha +8,68% ($117,7 ribu).
- **Kekuatan:** modal deployed terbesar di season ini ($6,76 juta); vault live
  dengan TVL nyata; guru tracking.
- **Kelemahan:** **pembuatan portofolio BELUM dibuka** ("Portfolio creation is not
  open yet. Apply as a creator") — juri tidak bisa mencoba loop inti produk.
  Beberapa portofolio unggulan **negatif all-time** (terbesar -11,45%).
  Crypto-heavy; strategi sahamnya tipis ("Stocks next" di proyek sejenis).

### 2.9 Zeus — Programmable — @zeus_exchange — app.zeustrade.io

- **Apa:** exchange perps di Base yang "menambah equity markets backed by stock
  tokens". UI trading live (BTC-USD $44.219, open interest, likuiditas).
- **Angka live (6 Des 2026):** likuiditas **$76,93**; OI long/short $33,95/$0,00.
- **Kekuatan:** exchange nyata dengan pasar live.
- **Kelemahan:** likuiditas sangat kecil ($76,93). Equity markets statusnya
  "adding" — belum tentu live. **Perps = leveraged trading** — zona regulasi
  terpanas dan rawan larangan "enable trading for US users" bila tidak geo-block
  dengan benar.

### 2.10 Deri Protocol — Programmable — @DeriProtocol — deri.io

- **Apa:** options/futures/powers/gamma onchain tanpa gas; posisi saham didanai
  USDC dengan akuntansi onchain + eksekusi brokerage. "Powered by Arbitrum".
- **Kekuatan:** protokol derivatif matang; produk options/futures nyata.
- **Kelemahan:** produk lama multi-chain (bukan dibangun untuk Quest — entrinya
  presumably fitur saham baru); **Arbitrum-centric** (keterkaitan Base lemah);
  derivatif = sensitivitas regulasi tertinggi di antara semua showcase.

### 2.11 Tabel celah → respons desain BullDraft

| # | Celah rival (bukti) | Respons desain kita |
|---|---|---|
| 1 | Butuh uang nyata (ChipWorks NFT+$CHIP; Gifted $0,10+; Glider deposit; Zeus/Deri trading) | **$0 untuk main.** Draft gratis di testnet; tanpa funding wallet, tanpa pembelian. Juri bisa coba tanpa keluar uang. |
| 2 | Tidak bisa dicoba juri dalam 2 menit (Engine B2B; Owl creator-gated; SlipNope 0 usage; Zeus butuh wallet + likuiditas) | **Draft 5 klik, leaderboard langsung terlihat.** Squad demo sudah terisi sebelum juri membuka app. |
| 3 | Keeper/oracle tidak transparan atau tidak jalan (SlipNope 0 fill; penyakit umum entri draft: keeper mati) | **Keeper harian + snapshot harga JSON di-commit ke repo + settle onchain + event.** Setiap skor bisa diaudit dari repo. |
| 4 | Terlalu kompleks untuk dijelaskan 3 menit (hook/oracle band; vault; perps) | **Satu kalimat:** "Draft 5 saham, skor naik-turunnya dilacak onchain tiap hari." |
| 5 | Token sudah meluncur → status "not eligible by default" jadi tanda tanya (ChipWorks $CHIP; Clanked 8 Nov; Glider) | **Tanpa token. 100% dibangun selama Quest Period.** Cerita orisinalitas bersih. |
| 6 | Traksi finansial kecil/negatif (Gifted $16,7 ribu volume, vault $608; SlipNope $0; Owl vault -11,45%) | Kita **tidak berpura-pura punya traksi finansial**; traksi kita = partisipasi game yang terhitung onchain (jumlah draft, bukan dolar). |
| 7 | Zona regulasi panas (perps/options/mystery-box = trading/gambling/derivatif; rawan larangan US-users) | **Fantasy points, tanpa trading, tanpa uang** — aman dari larangan §FAQ + Rules §6. |
| 8 | Keterkaitan saham lemah (LPing Cat generik; Deri Arbitrum-centric) | Skor kita **100% dari harga 10 saham large-cap nyata** (NVDA, AAPL, TSLA, GOOGL, META, MSFT, AMZN, AMD, NFLX, PLTR). |
| 9 | Tidak ada leaderboard/view yang bisa dicek tanpa wallet (kebanyakan rival) | **Leaderboard publik read-only + view `getSquad`/`getPortfolio`/`leaderboard`** — juri cek tanpa connect wallet. |
| 10 | Build-in-public lemah / tidak ada narasi | Post X berkala tag @buildonbase (tangan Boy) — juga mengejar award $6.000. |

**Catatan kejujuran:** DraftStocks (entri orang lain, kontrak Base Sepolia
`0xaE736f8D…`) TIDAK muncul di showcase resmi (pencarian "Draft" di halaman `.md`:
0 hasil). Bukan rival showcase — tidak dianalisis di sini.

---

## BAGIAN 3 — PEMETAAN DESAIN → KRITERIA + PEMILIHAN TRACK

### 3.1 Karena rubrik resmi tidak diterbitkan, ini peta ke 6 sinyal yang terlihat juri

| Sinyal yang dinilai juri | Desain BullDraft | Bukti yang bisa dicek juri |
|---|---|---|
| Produk live & bisa dicoba | App live (Netlify) + kontrak live (Base Sepolia) + draft berfungsi | URL app, alamat kontrak, Basescan |
| Kedalaman keterkaitan saham | Skor 100% dari harga 10 saham nyata, settle harian onchain | `getPrices`, snapshot JSON di repo |
| Kecocokan track | "Custom portfolios / market infrastructure" — contoh resmi track Programmable | Bedah ini (§3.2) |
| Orisinalitas | 100% dibangun selama Quest; tanpa token; mekanisme draft mingguan + lock + settle | Commit history repo baru |
| Kejelasan demo | 1 kalimat + video ≤3 menit: draft → lock → settle → leaderboard | Video Loom + post X |
| Build-in-public | Post X berkala tag @buildonbase | Timeline X Boy |

### 3.2 Pemilihan track — dengan angka

Field (peta pihak ketiga IMD, 3 Des 2026): **181 entri** — 31 Meme, 80 Agentic,
61 Programmable (+ 86 lead belum terkonfirmasi). Angka ini pihak ketiga, bukan resmi,
tapi satu-satunya peta field yang ada — dipakai sebagai estimasi, bukan fakta resmi.

| Track | Pool Base yang bisa dimenangkan | Field (estimasi) | Pool/entry | Kecocokan produk kita | Vonis |
|---|---|---|---|---|---|
| Meme and Community | $10.000 (sisanya $51.000 partner-gated: butuh launchpad/token) | ~31 | $323 | Buruk (tanpa token/meme) | Tolak — pool aksesibel paling kecil + fit buruk |
| Agentic Stock Finance | $20.000 | ~80 | $250 | Buruk (tanpa agen) | Tolak — field terbesar + fit buruk |
| **Programmable Stock Markets** | **$20.000** | **~61** | **$328** | **Langsung (custom portfolios / market infrastructure — contoh resmi track ini)** | **PILIH** |

**Alasan angka:** Programmable punya pool Base terbesar yang aksesibel ($20.000,
sama dengan Agentic) dengan field lebih kecil (61 vs 80) → pool/entry tertinggi
($328 vs $250) DAN kecocokan produk langsung. Meme kalah di kedua sumbu yang
penting: pool aksesibel hanya $10.000 dan fit buruk. Bila 3 pemenang per track
(asumsi — TIDAK diterbitkan resmi), rata-rata per pemenang Programmable ≈ $6.667.
**Keputusan: Programmable Stock Markets.**

### 3.3 Desain entri — BullDraft (ringkas, detail di repo)

- **Mekanik:** draft mingguan. Peserta draft 5 saham dari universe 10 large-cap.
  Skor = return rata-rata squad (close Jumat lalu → close hari berjalan).
  Lock Senin 13:30 UTC; settle harian Senin–Jumat 21:05 UTC; weekend = Friday
  close carried (eksplisit, bukan "tidak di-skor").
- **Kontrak `BullDraft.sol`:** `draftSquad`, `settleWeek` (hanya keeper),
  view sejak hari pertama: `getSquad`, `getPortfolio`, `participants`,
  `leaderboard`, `getPrices`. Tanpa dana di kontrak (tidak ada payable/trading).
- **Keeper:** GitHub Actions cron; sumber harga Stooq (primer) → Yahoo (fallback)
  → Nasdaq (fallback); snapshot harian di-commit (`data/prices/YYYY-MM-DD.json`).
- **App:** Vite + React + viem, deploy Netlify; leaderboard publik read-only.
- **Tes:** Foundry unit + unit parser keeper + smoke E2E Anvil. Semua hijau
  sebelum deploy. Target gerbang 95–100, peringkat 1–2.

---

## BAGIAN 4 — RISIKO + MITIGASI

| # | Risiko | Dampak bila terjadi | Mitigasi (sudah dirancang / aksi) |
|---|---|---|---|
| R1 | **Yahoo 429** di IP runner GitHub (tercatat parent) | Keeper gagal ambil harga → settle tertunda | Stooq sebagai PRIMER (jarang rate-limit, tanpa key); Yahoo hanya fallback; retry + backoff; snapshot kemarin sebagai carry darurat. **Update 8 Des: Stooq TIMEOUT dari VM (20 detik, 0 byte) — keeper diubah jadi PARALLEL RACE semua sumber + timeout 15 detik; uji live 47 detik, 20/20 harga via Yahoo.** |
| R2 | **Nasdaq lag ~1 hari** (tercatat parent) | Harga "kemarin" dipakai sebagai "hari ini" | Nasdaq hanya fallback lapis-3; bila semua sumber gagal → carry close terakhir + tandai eksplisit "carried" di app + snapshot (jangan pura-pura fresh). **Verifikasi 8 Des: Nasdaq 200, data nyata, lag terlihat (close terakhir 4 Des saat dicek 7 Des malam).** |
| R3 | Stooq mengubah format / down | Keeper gagal total hari itu | Parser defensif (validasi 10 ticker lengkap, tolak partial); fallback berlapis; alert di log Actions; settle bisa dijalankan manual dari VM dengan harga yang sama |
| R4 | **Faucet Base Sepolia** butuh login/CAPTCHA | Tidak bisa deploy / keeper kehabisan gas | **TERVERIFIKASI 8 Des: faucet PoW pk910 (saldo ~9,26 ETH) MENOLAK via API — `INVALID_CAPTCHA: captcha token missing`. Faucet tanpa-auth TIDAK ADA yang berhasil. → BUTUH BROWSER (parent/Boy): Coinbase faucet / Alchemy / QuickNode / Google Cloud faucet, ke alamat `0x38320A9F78f369aa310fD994A54f99aA17d23bAb`. Gas Sepolia murah — 1 deploy + ~5 settle/minggu ≈ receh.** |
| R5 | Keeper key bocor / hilang | Settle berhenti / orang lain settle | Key hanya di `.secrets/` (gitignored, chmod 600) + GitHub Secret; TIDAK PERNAH di laporan/chat/commit; keeper hanya bisa `settleWeek` (tanpa akses dana — kontrak tidak menyimpan dana) |
| R6 | **Verifikasi identitas pemenang** (W-8BEN, ID, 7 hari) | Hadiah hangus bila telat/gagal | Siapkan dokumen lebih awal; kanal KYC Boy sudah ada (chat KYC); respons ≤7 hari adalah tugas parent + Boy |
| R7 | Rubrik juri tidak diterbitkan | Salah optimasi | Optimasi ke 6 sinyal terlihat (§3.1); demo + build-in-public + produk yang bisa dicoba — bukan tebak-tebakan rubrik |
| R8 | Split hadiah per tempat tidak diterbitkan | Ekspektasi hadiah salah | Jangan klaim angka per tempat ke siapa pun; laporkan hanya pool track ($20.000) |
| R9 | Submission form belum terkonfirmasi (Apply Now = form submit?) | Submit gagal di menit akhir | **Aksi parent: verifikasi form via browser SEBELUM 11 Des**; submit 12 Des (buffer 1 hari) |
| R10 | Rival besar (Glider 100 ribu user, Owl $6,76 jt, Engine teraudit) | Kalah di "traksi" bila juri menilai itu | Diferensiasi: juri bisa MAIN dalam 2 menit dengan $0; transparansi keeper; orisinalitas 100% Quest-period; jangan adu traksi finansial |
| R11 | Deadline mepet (submit 13 Des 06:59 WIB) | Build tidak selesai | Jadwal §5 di bawah; submit 12 Des; potong scope bila perlu (fitur nice-to-have dibuang, inti tidak) |
| R12 | Regulasi: dituduh "trading"/"gaming" | Diskualifikasi | Pagar §1.3 Vonis B: tanpa trading, tanpa uang, tanpa token + disclaimer di app + README |
| R13 | Kontrak bug (skor salah / lock bocor) | Skor tidak adil → kredibilitas hancur | Tes Foundry menutup: draft duplikat, lock, settle ganda (idempotent), skor negatif/nol, view kosong; audit baca-ulang sebelum deploy; verifikasi source di Basescan |
| R14 | Video Loom + post X tertunda (tangan Boy) | Submit tidak lengkap | Naskah video + draft post disiapkan 11 Des di `docs/SUBMIT.md`; ingatkan Boy 12 Des pagi |

## 5. Jadwal (deadline keras 13 Des 06:59 WIB)

- 8 Des: bedah ini + kontrak + tes unit.
- 9 Des: keeper + app.
- 10 Des: deploy Sepolia + app live + smoke live.
- 11 Des: poles + naskah video Loom + draft post X + verifikasi form submit.
- 12 Des: SUBMIT (form + video X oleh Boy) — buffer 1 hari.

## 5b. Status build (8 Des ~03:15 WIB — terverifikasi)

- **Kontrak:** `src/BullDraft.sol` selesai. **18/18 tes Foundry hijau.**
- **Keeper:** `scripts/keeper/fetch-prices.mjs` — uji live 8 Des: 47 detik, 20/20 harga
  nyata via Yahoo (Stooq timeout dari VM, Nasdaq OK). Snapshot `data/prices/2026-12-07.json`.
- **E2E Anvil (harga nyata):** deploy → 3 draft → settle → leaderboard **HIJAU**.
  Leaderboard: Bob **-85** / Alice **-232** / Carol **-310** bps — sama persis dengan
  hitungan tangan. Portfolio Alice: NVDA/AAPL/TSLA/GOOGL/META, return
  [-680, +74, -1065, +110, +398] bps, skor -232, scored=true.
- **App:** Vite + React + viem, `npm run build` sukses.
- **Repo:** https://github.com/aldyferdiansyah3-lang/bulldraft — commit `5766271` (main).
- **TERTAHAN:** (1) faucet Sepolia ETH = 0 — faucet PoW pk910 menolak tanpa captcha,
  butuh browser (lihat R4); (2) deploy kontrak Sepolia menunggu faucet; (3) deploy app
  Netlify menunggu token CLI; (4) form submit belum terkonfirmasi (parent cek browser).

## 6. Yang masih tertahan / butuh parent

- Konfirmasi form submit (Apply Now Google Form = form submit?) — cek browser.
- Faucet Base Sepolia ETH bila faucet tanpa-auth mentok — bantu via browser.
- Video Loom + post X — tangan Boy (naskah di `docs/SUBMIT.md`).
- Submit form + laporan pra-submit 🚀 — tugas parent.
- Pantau voting rules build-in-public di X @buildonbase (tidak ada di halaman resmi).
