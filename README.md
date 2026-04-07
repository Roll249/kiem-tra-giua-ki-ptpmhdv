# Bài kiểm tra: Kiểm thử phần mềm hướng dịch vụ

## Đề bài
**ME - 4. Xây dựng Web Service RESTful (NodeJS) để quản lý sinh viên**

### Dữ liệu
```json
SinhVien { id, name, email, age }
```

## Cài đặt

```bash
npm install
```

## Chạy server

```bash
npm start
```

Server chạy tại: `http://localhost:3000`

## API Endpoints

| STT | Method | Endpoint | Mô tả | Điểm |
|-----|--------|----------|-------|------|
| 1 | GET | `/students` | Lấy danh sách sinh viên | 2đ |
| 2 | GET | `/students/{id}` | Lấy chi tiết sinh viên | 2đ |
| 3 | POST | `/students` | Thêm sinh viên mới | 2đ |
| 4 | PUT | `/students/{id}` | Cập nhật thông tin sinh viên | 2đ |
| 5 | DELETE | `/students/{id}` | Xóa sinh viên | 2đ |

## Ví dụ sử dụng

### 1. Lấy danh sách sinh viên
```bash
curl http://localhost:3000/students
```

### 2. Lấy chi tiết sinh viên
```bash
curl http://localhost:3000/students/1
```

### 3. Thêm sinh viên mới
```bash
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Pham Van D","email":"pvd@gmail.com","age":23}'
```

### 4. Cập nhật thông tin sinh viên
```bash
curl -X PUT http://localhost:3000/students/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Nguyen Van A Updated","age":25}'
```

### 5. Xóa sinh viên
```bash
curl -X DELETE http://localhost:3000/students/2
```

## Yêu cầu đạt được

- ✅ Tuân thủ RESTful (HTTP methods đúng)
- ✅ Trả về JSON
