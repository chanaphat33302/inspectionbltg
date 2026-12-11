# ระบบตรวจเช็คเครื่องจักรด้วย QR → Google Sheet

```
QR ติดเครื่อง ──สแกน──▶ index.html?m=<machineId> ──POST──▶ Apps Script ──▶ Google Sheet ──▶ Dashboard (ขั้นถัดไป)
```

## ไฟล์
| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` | ฟอร์มสำหรับมือถือ (เปิดจาก QR, รองรับ `&lock=1` ล็อคเครื่อง) |
| `dashboard.html` | หน้า Dashboard ดูภาพรวม ตารางตรวจ แผนผัง และกราฟแนวโน้ม |
| `qr.html` | สร้างและพิมพ์ QR Code แยกทุกเครื่อง (A4 / PNG) |
| `style.css` | ไฟล์ดีไซน์ร่วมของทุกหน้า |
| `systems.js` | ฟอร์มและเกณฑ์เตือนของแต่ละระบบ (คัดลอกจากแอปเดิม) |
| `machines.js` | รายชื่อเครื่องจักรทั้งหมด + ID |
| `config.js` | URL ของ Apps Script, token, รายชื่อผู้ตรวจ |
| `Code.gs` | โค้ดฝั่ง Google Sheet (รับข้อมูล) |

## ขั้นตอนตั้งค่า
1. สร้าง Google Sheet ใหม่ → **Extensions → Apps Script** → วางโค้ดจาก `Code.gs` → แก้ `TOKEN` เป็นรหัสของคุณ
2. **Deploy → New deployment → Web app** · Execute as: **Me** · Who has access: **Anyone** → คัดลอก URL ที่ลงท้าย `/exec` (ครั้งแรกต้องกด Authorize)
3. ทดสอบ: เปิด URL `/exec` ในเบราว์เซอร์ ต้องได้ `{"ok":true,...}`
4. แก้ `config.js`: ใส่ `APPS_SCRIPT_URL` และ `TOKEN` ให้ตรงกับ Code.gs
5. อัปโหลดโฟลเดอร์นี้ขึ้น GitHub Pages / Netlify (ต้องเป็น https)
6. สร้าง QR ของแต่ละเครื่อง ชี้ไปที่ `https://<เว็บของคุณ>/index.html?m=<machineId>`
   ตัวอย่าง: `index.html?m=fan__BL11__BL11_SA_Fan`

> ถ้าแก้ `Code.gs` ภายหลัง ต้อง **Deploy → Manage deployments → Edit → New version** ทุกครั้ง URL เดิมจึงใช้โค้ดใหม่

## ข้อมูลใน Sheet (สร้างอัตโนมัติ)
- **Inspections** – 1 แถวต่อ 1 การตรวจ: วันที่, เครื่อง, ผู้ตรวจ, สถานะ R/S/F, ระดับ (normal/warning/critical/…), รายการผิดปกติ, หมายเหตุ
- **Readings** – 1 แถวต่อ 1 ค่าที่วัด (Key, Label, Value, Unit, Level) เหมาะกับทำกราฟแนวโน้ม/Dashboard

## พฤติกรรมของฟอร์ม
- เกณฑ์เตือน (ค่าเริ่มผิดปกติ/เกินเกณฑ์) ใช้ชุดเดียวกับแอปเดิม ช่องกรอกเปลี่ยนสีทันที
- สถานะ S ไม่ต้องกรอกค่า · สถานะ F ต้องใส่หมายเหตุ
- ถ้าสัญญาณหลุด ข้อมูลจะเก็บในเครื่องและส่งซ้ำอัตโนมัติ (ปุ่มเหลือง "รอส่ง N") — มี ID กันบันทึกซ้ำ
- จำชื่อผู้ตรวจล่าสุดไว้ในเครื่อง

## Dashboard (`dashboard.html`)
- อ่านข้อมูลจากชีต `Inspections` ผ่าน Apps Script (`?action=data`) ทุก 5 นาที หรือกด "รีเฟรช"
- ถ้ายังไม่ได้ใส่ `APPS_SCRIPT_URL` จะแสดง **ข้อมูลตัวอย่าง (DEMO)** อัตโนมัติ · บังคับดูข้อมูลตัวอย่างด้วย `dashboard.html?demo=1`
- **หลังอัปเดต `Code.gs` ต้อง Deploy → Manage deployments → Edit → New version** ไม่เช่นนั้น Dashboard จะโหลดข้อมูลไม่ได้
- ปรับจำนวนวันที่ถือว่า "ตรวจแล้ว" ได้ที่มุมขวาบน (7/14/30 วัน)

## รูปถ่าย
- ฟอร์มถ่าย/เลือกรูปได้สูงสุด 4 รูป ย่อเหลือด้านยาว 1280px (JPEG) บนมือถือก่อนส่ง
- Apps Script เก็บรูปไว้ในโฟลเดอร์ Drive ชื่อ `Machine Inspection Photos` (สร้างอัตโนมัติ) และใส่ลิงก์ในคอลัมน์ `Photos` ของชีต `Inspections`
- รูปตั้งค่าเป็น "ใครมีลิงก์ก็ดูได้" เพื่อให้ Dashboard แสดงรูปย่อได้ (ไม่มีใครค้นเจอรูปได้ถ้าไม่มีลิงก์)
- **หลังอัปเดต `Code.gs` ต้อง Deploy เป็น New version และกด Authorize ใหม่ 1 ครั้ง** เพราะต้องขอสิทธิ์เข้าถึง Google Drive

## ข้อจำกัดที่ควรรู้
- `TOKEN` เห็นได้จาก source ของหน้าเว็บ เป็นแค่ตัวกันสแปม ไม่ใช่ระบบความปลอดภัยจริง
- Apps Script รับ POST ได้ช้า ~1–3 วินาทีต่อครั้ง
