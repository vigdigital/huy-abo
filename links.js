/* ============================================================
   DỮ LIỆU THƯ VIỆN (tab "Thư viện": tài liệu, video, bài viết)
   ------------------------------------------------------------
   - Mỗi mục: group (id nhóm phân loại), title (tên hiển thị),
     url (https://...), note (ghi chú ngắn, tùy chọn).
   - Thêm nhóm phân loại: thêm một dòng trong LINK_GROUPS (id không dấu, không trùng).
     Nhóm chưa có mục nào thì tự ẩn trong tab Thư viện.
   - Thêm link: thêm một dòng { ... } vào LINKS.
   ============================================================ */

const LINK_GROUPS = [
  { id: "product",  name: "Sản phẩm" },
  { id: "business", name: "Kinh doanh" },
  { id: "audio",    name: "Bài nghe" },
];

const LINKS = [
  { group: "product", title: "Máy lọc nước eSpring", url: "https://www.facebook.com/share/p/1KNiuRAZ8b/?mibextid=wwXIfr", note: "Bài giới thiệu (Facebook)" },
  { group: "product", title: "Máy lọc không khí Atmosphere Mini", url: "https://www.facebook.com/share/r/1Dq7ZTcLho/?mibextid=wwXIfr", note: "Video (Facebook)" },
  { group: "product", title: "Satinique - chăm sóc tóc gãy rụng", url: "https://www.facebook.com/reel/29039204759055434", note: "Video (Facebook)" },
  { group: "product", title: "Minh hoạ sữa tắm G&H", url: "https://www.facebook.com/share/v/19U8o7cpye/?mibextid=wwXIfr", note: "Video (Facebook)" },
  { group: "product", title: "eSpring - Lõi lọc trước và sau khi sử dụng", url: "https://www.facebook.com/share/p/1FR6YkkkHx/", note: "Bài viết (Facebook)" },
  { group: "product", title: "Chất lượng lõi carbon New eSpring", url: "https://www.facebook.com/share/v/1QsE6am1GK/", note: "Video (Facebook)" },
  { group: "product", title: "Làm bắp rang bơ", url: "https://www.facebook.com/share/r/1KfeZLDUZp/?mibextid=wwXIfr", note: "Video (Facebook)" },
  { group: "product", title: "Minh hoạ SA8", url: "https://www.facebook.com/share/v/1CjxBeK5GW/?mibextid=wwXIfr", note: "Video (Facebook)" },

  { group: "business", title: "Kinh doanh Amway bằng Tái tiêu dùng", url: "https://www.facebook.com/share/v/1E9i2bHPrn/?mibextid=wwXIfr", note: "Video (Facebook)" },
  { group: "business", title: "Câu chuyện thành công - Diamond Tâm & Tuyến", url: "https://www.facebook.com/share/v/1GusPU6gUc/?mibextid=wwXIfr", note: "Video (Facebook)" },
];
