# ERP System

ระบบ ERP ขนาดเล็กสำหรับจัดการทีม สมาชิก และสินค้า พัฒนาด้วย Laravel, PostgreSQL, และ React 

## เทคโนโลยีและเครื่องมือ

![PHP](https://img.shields.io/badge/PHP-8.3%2B-777BB4?logo=php&logoColor=white)
![Laravel](https://img.shields.io/badge/Laravel-13-FF2D20?logo=laravel&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Inertia.js](https://img.shields.io/badge/Inertia.js-React-9553E9)
![Node.js](https://img.shields.io/badge/Node.js-22%2B-339933?logo=nodedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Frontend_build-646CFF?logo=vite&logoColor=white)


## ฟังก์ชันหลัก

- เข้าสู่ระบบและยืนยันอีเมล
- สมัครสมาชิกได้เมื่อมีคำเชิญเข้าทีมเท่านั้น
- ผู้รับคำเชิญใหม่สมัครจากลิงก์ได้ โดยลิงก์เชิญใช้ยืนยันอีเมลและเพิ่มเข้าทีมให้อัตโนมัติ
- สร้างทีมภายหลัง สลับทีม เชิญสมาชิก และจัดการบทบาท
- ลบทีมได้เฉพาะเจ้าของทีมนั้น ทีมส่วนตัวลบไม่ได้
- จัดการสินค้าในทีม
- ตั้งรหัสผ่านใหม่เมื่อจำรหัสผ่านไม่ได้

## เมนูในระบบ

เมนูหลักที่เกี่ยวกับข้อมูลธุรกิจจะแสดงเมื่อเลือกทีมแล้ว:

- **ภาพรวม** — หน้าเริ่มต้นของทีม แสดงคำทักทาย ทางลัดไปยังสินค้าและทีม สถานะยืนยันอีเมล และคำเชิญที่รอตอบรับ
- **สินค้า** — ดูรายการสินค้าและข้อมูล SKU รายละเอียด หน่วยนับ หมวดหมู่ ราคาทุน ราคาขาย และสถานะเปิดใช้งาน ผู้มีสิทธิ์จัดการสามารถเพิ่มหรือแก้ไขสินค้าได้
- **หมวดหมู่สินค้า** — จัดกลุ่มสินค้า ดูรายละเอียดและจำนวนสินค้าในแต่ละหมวดหมู่ ผู้มีสิทธิ์จัดการสามารถเพิ่ม แก้ไข หรือลบหมวดหมู่ได้
- **คลังสินค้า** — ดูจำนวนสินค้าคงเหลือแยกตามรายการและหน่วยนับ ผู้มีสิทธิ์จัดการคลังสามารถปรับจำนวน ซึ่งบันทึกเป็นรายการรับเข้าหรือเบิกออก
- **ประวัติคลังสินค้า** — ดูรายการรับเข้าและเบิกออกย้อนหลัง ค้นหาด้วยชื่อหรือ SKU และกรองตามประเภท ผู้บันทึก และช่วงวันที่ พร้อมแบ่งหน้า
- **ทีมและสมาชิก** — ดูทีมที่เข้าร่วม สร้างหรือจัดการทีม เชิญสมาชิก และกำหนดบทบาทตามสิทธิ์ของผู้ใช้
- **รายงาน** — ดูสรุปจำนวนสินค้า หมวดหมู่ สมาชิก สถานะสินค้าคงเหลือ มูลค่าต้นทุนในคลัง และประวัติรับเข้า/เบิกออก 10 รายการล่าสุด

เมนูบัญชีผู้ใช้มี **ตั้งค่า** และ **ออกจากระบบ** โดยหน้าตั้งค่ามีเมนูย่อย:

- **โปรไฟล์** — จัดการข้อมูลโปรไฟล์และบัญชีผู้ใช้
- **ความปลอดภัย** — จัดการรหัสผ่านและการตั้งค่าความปลอดภัยของบัญชี
- **ทีม** — ดูและจัดการทีมที่เข้าร่วม รวมถึงสมาชิกและคำเชิญตามสิทธิ์

## เครื่องมือ

โปรเจกต์ต้องใช้ Git, PHP 8.3 ขึ้นไป (พร้อมส่วนเชื่อมต่อ PostgreSQL), Composer, Node.js 22 ขึ้นไป และ PostgreSQL

### macOS

1. ติดตั้ง [Homebrew](https://brew.sh/) หากยังไม่มี โดยเปิด Terminal แล้วรัน:

   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

2. ติดตั้งเครื่องมือและเริ่ม PostgreSQL:

   ```bash
   brew install git php composer node postgresql
   brew services start postgresql
   ```

3. ตรวจสอบว่าเครื่องมือพร้อมใช้งาน:

   ```bash
   git --version
   php -v
   composer --version
   node -v
   psql --version
   php -m | grep -Ei 'pdo_pgsql|pgsql'
   ```

   เวอร์ชัน PHP ต้องเป็น 8.3 ขึ้นไป, Node.js 22 ขึ้นไป และคำสั่งตรวจ PHP ต้องแสดง `pdo_pgsql` หากเพิ่งติดตั้ง Homebrew ให้ทำตามคำแนะนำเพิ่ม Homebrew ลง `PATH` ที่ตัวติดตั้งแสดงก่อน

### Windows

วิธีนี้ใช้ WSL2 กับ Ubuntu เพื่อให้คำสั่ง PHP, PostgreSQL และ Node.js ทำงานในสภาพแวดล้อมเดียวกัน

1. เปิด PowerShell แบบ **Run as administrator** แล้วติดตั้ง Ubuntu:

   ```powershell
   wsl --install -d Ubuntu-24.04
   ```

   รีสตาร์ตเครื่องเมื่อระบบแจ้ง จากนั้นเปิด Ubuntu จาก Start Menu และตั้งชื่อผู้ใช้กับรหัสผ่าน Linux ของคุณ (ตอนพิมพ์รหัสผ่านจะไม่แสดงตัวอักษร)
2. เปิด Terminal ของ Ubuntu แล้วติดตั้งเครื่องมือ:

   ```bash
   sudo apt update
   sudo apt install -y git curl unzip composer postgresql php-cli php-pgsql php-sqlite3 php-mbstring php-xml php-curl php-zip php-bcmath
   ```

3. ติดตั้ง Node.js 22 ด้วย nvm:

   ```bash
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
   source ~/.bashrc
   nvm install 22
   nvm use 22
   ```

4. ตรวจสอบเครื่องมือ:

   ```bash
   git --version
   php -v
   composer --version
   node -v
   psql --version
   php -m | grep -Ei 'pdo_pgsql|pgsql'
   ```

   ทำขั้นตอนถัดไปทั้งหมดใน Terminal ของ Ubuntu ไม่ใช่ PowerShell แนะนำให้เก็บโฟลเดอร์โปรเจกต์ไว้ใน Linux home directory (เช่น `~/projects`) เพื่อให้ติดตั้งแพ็กเกจและตรวจจับการเปลี่ยนไฟล์ได้รวดเร็ว

## ติดตั้งโปรเจกต์

ทำขั้นตอนต่อไปนี้ใน Terminal ของ macOS หรือ Ubuntu บน WSL ตามระบบที่เตรียมไว้

### 1. Clone โปรเจกต์

```bash
mkdir -p ~/projects
cd ~/projects
git clone https://github.com/Kaninpan/ERP-System.git
cd ERP-System
```

### 2. เตรียม PostgreSQL

**macOS:** Homebrew จะสร้างผู้ใช้ PostgreSQL ตามชื่อผู้ใช้ macOS ของคุณ สร้างฐานข้อมูล:

```bash
createdb erp_system
whoami
```

**Windows/WSL Ubuntu:** เริ่ม PostgreSQL และสร้างผู้ใช้กับฐานข้อมูล:

```bash
sudo service postgresql start
sudo -u postgres createuser --createdb "$(whoami)"
createdb erp_system
whoami
```

หากมีฐานข้อมูล `erp_system` หรือผู้ใช้ชื่อเดียวกันอยู่แล้ว ไม่ต้องสร้างซ้ำ

### 3. ตั้งค่าแอป

สร้างไฟล์ตั้งค่าจากตัวอย่าง แล้วเปิดแก้ไข:

```bash
cp .env.example .env
nano .env
```

ตั้งค่า `DB_USERNAME` เป็นผลลัพธ์จากคำสั่ง `whoami` ในขั้นตอนก่อนหน้า ส่วน Homebrew และ WSL ที่ติดตั้งตามขั้นตอนนี้ให้ปล่อย `DB_PASSWORD` ว่างไว้ได้ ตรวจให้แน่ใจว่าค่าฐานข้อมูลเป็นดังนี้:

```dotenv
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=erp_system
DB_USERNAME=ชื่อผู้ใช้จากคำสั่ง whoami
DB_PASSWORD=
```

บันทึกไฟล์ใน nano ด้วย `Ctrl+O`, กด `Enter` แล้วออกด้วย `Ctrl+X`

### 4. ติดตั้ง dependencies และเตรียมฐานข้อมูล

รันจากโฟลเดอร์ `ERP-System`:

```bash
composer install
npm ci
php artisan key:generate
php artisan migrate
npm run build
```

ไม่ต้องใช้ `php artisan db:seed` ให้สร้างบัญชีและทีมลง PostgreSQL จาก Terminal ตามขั้นตอนถัดไป

โฟลเดอร์ `database/` เก็บ migration สำหรับสร้างโครงสร้างฐานข้อมูล ไม่ใช่ไฟล์ฐานข้อมูล PostgreSQL โดยตรง migrations สร้างเฉพาะ table ที่ระบบใช้ เช่น `users`, `teams`, `team_members`, `team_invitations`, `products` และ table สนับสนุนของ Laravel สำหรับ session, password reset, cache และ queue ตารางสนับสนุนเหล่านี้ยังจำเป็นตามค่าใน `.env.example` จึงไม่ได้ลบ migration ที่เกี่ยวข้องออก

### สร้างบัญชีเริ่มต้นผ่าน Terminal

ตรวจให้แน่ใจว่า `.env` ตั้ง `DB_CONNECTION=pgsql` และค่า `DB_*` ชี้ไปยังฐานข้อมูล `erp_system` จากนั้นรันคำสั่งนี้ในโฟลเดอร์โปรเจกต์ เพื่อเพิ่มผู้ใช้ ทีม และสิทธิ์เจ้าของทีมลงฐานข้อมูล:

```bash
php artisan app:setup-dev-account
```

คำสั่งนี้ใช้ Laravel จัดการ password hash และรันซ้ำได้โดยไม่สร้างผู้ใช้หรือทีมซ้ำ แต่จะตั้งรหัสผ่านบัญชีกลับเป็น `1` ทุกครั้ง คำสั่งจะปฏิเสธการทำงานเมื่อ `APP_ENV=production` ใช้เฉพาะฐานข้อมูล Local และเปลี่ยนรหัสผ่านก่อนนำระบบไปใช้งานจริง

## เปิดระบบ

เปิด Terminal 2 หน้าต่าง โดยทั้งสองหน้าต่างอยู่ในโฟลเดอร์ `ERP-System` (บน Windows ให้ใช้ Terminal ของ Ubuntu)

**Terminal 1 — Laravel:**

```bash
php artisan serve
```

**Terminal 2 — Vite:**

```bash
npm run dev
```

เปิด <http://127.0.0.1:8000> ในเบราว์เซอร์

หากใช้ WSL แล้วเบราว์เซอร์บน Windows เปิด URL ไม่ได้ ให้ตรวจว่า PostgreSQL, Laravel และ Vite ทำงานอยู่ใน Ubuntu และลองเปิด `http://localhost:8000` อีกครั้ง หากพอร์ต 8000 ถูกใช้งาน ให้หยุด Laravel ด้วย `Ctrl+C` แล้วเริ่มใหม่ด้วย `php artisan serve --port=8001`; แก้ `APP_URL` ใน `.env` เป็น `http://localhost:8001` และเปิด `http://127.0.0.1:8001`

## ทดลองใช้งานระบบ

### เข้าสู่ระบบ

หลังเพิ่มบัญชีตามขั้นตอนข้างต้น เข้าใช้งานได้ด้วยบัญชี Local:

| ช่อง | ค่า |
| --- | --- |
| ชื่อ | `DEV Testing` |
| ทีม | `DEV Testing` |
| อีเมล | `a@a.com` |
| รหัสผ่าน | `1` |

รหัสผ่านนี้เป็นค่าตั้งต้นที่เปิดเผยในเอกสาร ใช้สำหรับ Local เท่านั้นและควรเปลี่ยนทันที ห้ามนำบัญชีนี้ไปใช้บน Production

### ทดลองเชิญสมาชิกและสมัครสมาชิก

อีเมลในโหมด Local จะไม่ถูกส่งไปยัง inbox จริง แต่เนื้อหาและลิงก์จะถูกเขียนไว้ใน `storage/logs/laravel.log`

1. เข้าระบบด้วยบัญชี `a@a.com` แล้วเลือกทีม `DEV Testing`
2. เปิด Terminal อีกหน้าต่างที่โฟลเดอร์โปรเจกต์ แล้วเริ่มติดตาม log:

   ```bash
   mkdir -p storage/logs
   touch storage/logs/laravel.log
   tail -n 0 -f storage/logs/laravel.log
   ```

3. ส่งคำเชิญไปยังอีเมลที่ยังไม่เคยสมัคร แล้วคัดลอกลิงก์คำเชิญล่าสุดจาก log ไปเปิดในหน้าต่าง Private/Incognito หรือ browser profile อื่น กด `Ctrl+C` เพื่อหยุดติดตาม log
4. กรอกชื่อและตั้งรหัสผ่าน ระบบยืนยันอีเมลจากคำเชิญ เพิ่มเข้าทีม และเข้าสู่ระบบให้อัตโนมัติ ตรวจสอบ Dashboard และหน้า “ทีมของฉัน”
5. ทดลองส่งคำเชิญไปยังอีเมลที่มีบัญชีแล้ว: เปิดลิงก์ เข้าสู่ระบบด้วยบัญชีนั้น แล้วตอบรับคำเชิญจาก Dashboard

คำเชิญหมดอายุใน 3 วัน และใช้ได้ครั้งเดียว ลิงก์ใน log มี token ลับ อย่าโพสต์หรือส่งต่อให้ผู้อื่น

### ทดลองทีม สินค้า และกู้รหัสผ่าน

- เจ้าของทีมเชิญสมาชิก จัดการทีม และลบทีมที่ตนเองเป็นเจ้าของได้ ผู้ดูแลและสมาชิกทั่วไปไม่มีสิทธิ์ลบทีม
- ทดลองสร้างและแก้ไขสินค้าในทีมด้วยเจ้าของหรือผู้ดูแล และตรวจว่าสมาชิกทั่วไปไม่มีสิทธิ์จัดการสินค้า
- สมาชิกที่ถูกเชิญสามารถออกจากทีมหรือถูกนำออกได้
- การส่งคำเชิญทำงานทันที ไม่ต้องเปิด `php artisan queue:work`
- เลือก “ลืมรหัสผ่าน?” ในหน้าเข้าสู่ระบบ กรอก `a@a.com` แล้วใช้ลิงก์รีเซ็ตล่าสุดจาก `storage/logs/laravel.log`

หากต้องการส่งอีเมลไป inbox จริง ต้องตั้งค่า SMTP ของผู้ให้บริการก่อน และเก็บ credential ไว้ใน `.env` เท่านั้น

## รันทดสอบอัตโนมัติ

```bash
php artisan test
npm run types:check
npm run build
```

Laravel tests ใช้ SQLite แบบ in-memory ตาม `phpunit.xml` จึงไม่ลบหรือเปลี่ยนข้อมูล PostgreSQL ที่ใช้พัฒนา

## แก้ปัญหาเบื้องต้น

- **เชื่อมต่อฐานข้อมูลไม่ได้:** ตรวจว่า PostgreSQL ทำงานอยู่, มีฐานข้อมูล `erp_system` และ `DB_USERNAME` ใน `.env` ตรงกับผู้ใช้ PostgreSQL จากนั้นรัน `php artisan config:clear` (บน WSL เริ่มบริการด้วย `sudo service postgresql start`)
- **PHP แจ้งว่าไม่พบ pgsql:** ตรวจผล `php -m | grep -Ei 'pdo_pgsql|pgsql'`; บน Ubuntu ติดตั้งส่วนเชื่อมต่อด้วย `sudo apt install php-pgsql`
- **หน้าสมัครแจ้งว่าต้องมีคำเชิญ:** สมัครผ่านลิงก์คำเชิญที่ยังไม่หมดอายุและยังไม่ถูกใช้
- **หน้าเว็บหา Vite manifest ไม่พบ:** ตรวจว่ารัน `npm run dev` อยู่ หรือรัน `npm run build` ใหม่
- **พอร์ต 8000 ถูกใช้งาน:** ใช้ `php artisan serve --port=8001` และแก้ `APP_URL` ให้ตรงกัน
- **ไม่พบอีเมลใน inbox:** เป็นปกติสำหรับ Local; ตรวจลิงก์ใน `storage/logs/laravel.log` หรือตั้งค่า SMTP

