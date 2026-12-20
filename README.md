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

## สิ่งที่ต้องติดตั้งก่อน

คำสั่งด้านล่างเป็นตัวอย่างสำหรับ macOS ที่ใช้ Homebrew:

```bash
brew install git php composer node postgresql
brew services start postgresql
```

ต้องใช้ PHP 8.3 ขึ้นไป, Composer, Node.js 22 ขึ้นไป และ PostgreSQL หากติดตั้ง PostgreSQL แบบระบุเวอร์ชัน ให้ใช้ชื่อ service ตามที่ติดตั้ง เช่น `postgresql@16`

## ติดตั้งจากการ clone

### 1. Clone โปรเจกต์

```bash
git clone https://github.com/Kaninpan/ERP-System.git
cd ERP-System
```

### 2. สร้างฐานข้อมูล PostgreSQL

สร้างฐานข้อมูลสำหรับโปรเจกต์:

```bash
createdb erp_system
```

ถ้ามีฐานข้อมูลชื่อนี้อยู่แล้ว ข้ามขั้นตอนนี้ได้

### 3. ตั้งค่าไฟล์ `.env`

```bash
cp .env.example .env
nano .env
```

ใน `.env` ตรวจสอบค่าฐานข้อมูลให้ตรงกับเครื่อง:

```dotenv
APP_URL=http://localhost:8000
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=erp_system
DB_USERNAME=ชื่อผู้ใช้ PostgreSQL ของคุณ
DB_PASSWORD=
```

ใช้คำสั่ง `whoami` ดูชื่อผู้ใช้ได้สำหรับ PostgreSQL ที่ติดตั้งผ่าน Homebrew มักใช้ชื่อนี้เป็น `DB_USERNAME` และปล่อย `DB_PASSWORD` ว่างได้ หากตั้งรหัสผ่าน PostgreSQL ไว้ ให้ใส่รหัสผ่านนั้นแทน

### 4. ติดตั้ง dependencies และเตรียมแอป

รันจากโฟลเดอร์โปรเจกต์:

```bash
composer install
npm ci
php artisan key:generate
php artisan config:clear
php artisan migrate
php artisan db:seed
npm run build
```

คำสั่ง `db:seed` สร้างบัญชีทดสอบสำหรับ Local ตาม [DatabaseSeeder.php](./database/seeders/DatabaseSeeder.php) เท่านั้น **ห้ามใช้บัญชีทดสอบนี้ใน Production**

## เปิดใช้งานในเครื่อง

เปิด Terminal 2 หน้าต่าง โดยทั้งสองหน้าต่างต้องอยู่ในโฟลเดอร์ `ERP-System`

**Terminal 1 — Laravel**

```bash
php artisan serve
```

**Terminal 2 — Vite**

```bash
npm run dev
```

เปิดเว็บที่ <http://127.0.0.1:8000>

ถ้าพอร์ต 8000 ถูกใช้อยู่ ให้เริ่ม Laravel ด้วย `php artisan serve --port=8001` และเปลี่ยน `APP_URL` ใน `.env` เป็น `http://localhost:8001`

## บัญชีสำหรับทดสอบ Local

หลังรัน `php artisan db:seed` ใช้บัญชี:

| ช่อง | ค่า |
| --- | --- |
| อีเมล | `test@example.com` |
| รหัสผ่าน | `password` |

บัญชีนี้เป็นบัญชีทดสอบสำหรับเครื่อง Local เท่านั้น ให้เปลี่ยนรหัสผ่านหรือสร้างบัญชีใหม่ก่อนนำระบบไปใช้งานจริง

## ทดสอบ flow คำเชิญและสมัครสมาชิกจนจบ

### ผู้เชิญ

1. เข้าระบบด้วยบัญชี Local ด้านบน
2. เปิดเมนูทีม แล้วเลือกทีมที่ต้องการเชิญสมาชิก
3. ส่งคำเชิญไปยังอีเมลที่ยังไม่มีบัญชีในระบบ
4. เปิด Terminal อีกหน้าต่างก่อนส่งคำเชิญ แล้วดูอีเมลใหม่ที่ถูกบันทึกใน log:

   ```bash
   mkdir -p storage/logs && touch storage/logs/laravel.log
   tail -n 0 -f storage/logs/laravel.log
   ```

5. คัดลอกลิงก์คำเชิญล่าสุดไปเปิดในหน้าต่าง Private/Incognito หรือ browser profile อื่น เพื่อทดสอบในฐานะสมาชิกใหม่ กด `Ctrl+C` เพื่อหยุดการติดตาม log

### ผู้รับคำเชิญใหม่

1. ลิงก์จะเปิดหน้าสมัครสมาชิก โดยอีเมลถูกกำหนดตามคำเชิญ
2. กรอกชื่อและตั้งรหัสผ่าน แล้วกดสร้างบัญชี
3. ระบบยืนยันอีเมลจากลิงก์เชิญ เพิ่มสมาชิกเข้าในทีม และเข้าสู่ระบบให้อัตโนมัติ
4. ตรวจหน้า Dashboard และหน้า “ทีมของฉัน” ว่าสมาชิกอยู่ในทีมที่เชิญ และไม่มีทีมส่วนตัวถูกสร้างเพิ่ม
5. ทดลองสร้างทีมใหม่ภายหลังได้จากหน้า “ทีมของฉัน”

### ผู้รับที่มีบัญชีอยู่แล้ว

1. ส่งคำเชิญไปยังอีเมลที่ลงทะเบียนไว้แล้ว
2. ลิงก์ในอีเมลจะพาไปหน้าเข้าสู่ระบบ
3. เข้าสู่ระบบ แล้วตอบรับคำเชิญจาก Dashboard

### ทดสอบสิทธิ์ทีมและสินค้า

- เจ้าของทีมสามารถเชิญสมาชิก จัดการทีม และลบทีมที่ตนเองเป็นเจ้าของได้
- ผู้ดูแลและสมาชิกทั่วไปไม่สามารถลบทีมได้
- สมาชิกที่ถูกเชิญสามารถออกจากทีม หรือถูกนำออกได้ โดยระบบไม่บังคับให้มีทีมส่วนตัว
- ทดลองสร้างและแก้ไขสินค้าในทีมด้วยเจ้าของ/ผู้ดูแล และตรวจว่าสมาชิกทั่วไปไม่มีสิทธิ์จัดการสินค้า

## ทดสอบลืมรหัสผ่านใน Local

ในค่าเริ่มต้นของ [.env.example](./.env.example) ใช้ `MAIL_MAILER=log` จึงไม่ได้ส่งอีเมลออกไปยัง inbox จริง แต่เขียนเนื้อหาอีเมลลง `storage/logs/laravel.log`

การส่งคำเชิญทำงานทันที ไม่ต้องเปิด `php artisan queue:work`

1. เปิดหน้าเข้าสู่ระบบ แล้วเลือก “ลืมรหัสผ่าน?”
2. กรอกอีเมลบัญชีทดสอบ
3. ใช้ลิงก์รีเซ็ตล่าสุดจาก log แล้วตั้งรหัสผ่านใหม่

ลิงก์ใน log มี token ลับ อย่าโพสต์หรือส่งต่อให้ผู้อื่น หากต้องการส่งอีเมลจริงต้องตั้งค่า SMTP ของผู้ให้บริการก่อน และเก็บ credential ไว้ใน `.env` เท่านั้น

## รันทดสอบอัตโนมัติ

```bash
php artisan test
npm run types:check
npm run build
```

ชุด Laravel tests ใช้ SQLite แบบ in-memory ตาม `phpunit.xml` จึงไม่ลบหรือเปลี่ยนข้อมูลใน PostgreSQL ที่ใช้พัฒนา

## แก้ปัญหาเบื้องต้น

- **เชื่อมต่อฐานข้อมูลไม่ได้:** ตรวจว่า PostgreSQL ทำงานอยู่, ฐานข้อมูล `erp_system` มีอยู่ และค่า `DB_*` ใน `.env` ถูกต้อง จากนั้นรัน `php artisan config:clear`
- **หน้าสมัครแจ้งว่าต้องมีคำเชิญ:** เปิดหน้าสมัครผ่านลิงก์คำเชิญที่ยังไม่หมดอายุและยังไม่ถูกใช้ คำเชิญปัจจุบันหมดอายุใน 3 วัน
- **หน้าเว็บหา Vite manifest ไม่พบ:** ตรวจว่ารัน `npm run dev` อยู่ หรือรัน `npm run build` ใหม่
- **พอร์ต 8000 ถูกใช้งาน:** ใช้ `php artisan serve --port=8001` และแก้ `APP_URL` ให้ตรงกัน
- **ไม่พบอีเมลใน inbox:** เป็นพฤติกรรมปกติของ Local ที่ใช้ `MAIL_MAILER=log`; ตรวจอีเมลที่ `storage/logs/laravel.log` หรือกำหนด SMTP ก่อน

