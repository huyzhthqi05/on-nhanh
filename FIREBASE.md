# Bật đồng bộ cho Ôn Nhanh

1. Mở dự án `hyzhthqi` trong [Firebase Console](https://console.firebase.google.com/project/hyzhthqi/overview). Cấu hình ứng dụng web đã có trong `firebase-config.js`.
2. Trong **Authentication → Sign-in method**, bật **Email/Password**.
3. Trong **Firestore Database**, tạo cơ sở dữ liệu. Mở thẻ **Rules**, dán nội dung tệp `firestore.rules` và chọn **Publish**. Bộ quy tắc giới hạn mỗi tài khoản đọc và ghi các lượt làm của chính mình.
4. Đưa `index.html`, `app.js`, `hero.webp`, `firebase-config.js` và `firebase-sync.js` lên repository GitHub. Kết nối repository với Vercel, chọn preset **Other** và triển khai từ thư mục chứa `index.html`. Bản này chạy trực tiếp, không cần bước build. Nếu Firebase yêu cầu, thêm tên miền Vercel trong **Authentication → Settings → Authorized domains**.

Cấu hình ứng dụng web được tải trong trình duyệt. Chỉ dùng đối tượng cấu hình của ứng dụng web và giữ khóa service account ngoài repository.

## Kiểm tra sau khi triển khai

- Tạo tài khoản trong **Authentication → Users → Add user**, đăng nhập rồi nộp bài rồi vào **Tài khoản → Tiến độ**. Chờ trạng thái **Đã đồng bộ**.
- Đăng nhập cùng tài khoản trên thiết bị hoặc hồ sơ trình duyệt khác. Kiểm tra lượt làm xuất hiện trong lịch sử. Đăng nhập tài khoản khác để kiểm tra dữ liệu tách biệt.
- Thử mất mạng khi đang đăng nhập, nộp bài và kết nối lại. Firestore giữ các thao tác đang chờ trên trình duyệt hỗ trợ IndexedDB. Kiểm tra trạng thái đổi từ **Chờ đồng bộ** sang **Đã đồng bộ**.
- Để nhập tiến độ cũ, tạo tài khoản Firebase với cùng email và chọn **Nhập tiến độ từ trình duyệt này**. Nút chỉ xuất hiện khi trang chạy trên đúng địa chỉ web và trong trình duyệt đã lưu dữ liệu cũ. Nếu đổi từ địa chỉ xem trước sang tên miền Vercel, trình duyệt tách hai vùng lưu trữ. Khi đó cần thêm chức năng xuất và nhập tệp để di chuyển dữ liệu giữa hai địa chỉ.

Khi cấu hình là `null`, trang dùng đăng nhập và tiến độ cục bộ như trước. Việc sao lưu và kiểm tra khôi phục dữ liệu cần cấu hình riêng trong dự án Firebase.
