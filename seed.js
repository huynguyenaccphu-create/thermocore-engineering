const db = require('./src/config/database');

const POSTS = [
  { title: 'Chính thức ra mắt ASHRAE Student Branch – IUH', publish_date: '2026-07-12', category_id: 1, content: 'Chi hội sinh viên ASHRAE tại Trường Đại học Công nghiệp TP.HCM chính thức được thành lập, mở ra cơ hội kết nối sinh viên ngành Nhiệt – Lạnh với cộng đồng HVAC&R toàn cầu.', thumbnail: 'featured photo' },
  { title: 'Workshop: Cơ bản về tải lạnh và phần mềm HAP', publish_date: '2026-07-05', category_id: 2, content: 'Buổi thực hành tính tải lạnh công trình thương mại với Hourly Analysis Program dành cho thành viên mới.', thumbnail: 'workshop photo' },
  { title: 'Đoàn sinh viên tham quan nhà máy sản xuất AHU', publish_date: '2026-06-28', category_id: 3, content: 'Chuyến tham quan thực tế dây chuyền sản xuất thiết bị xử lý không khí tại KCN Amata, Đồng Nai.', thumbnail: 'site visit photo' },
  { title: 'Mở đơn tuyển thành viên Gen 1 – hạn 31/07', publish_date: '2026-06-20', category_id: 4, content: 'Tuyển thành viên cho các ban Kỹ thuật, Truyền thông và Sự kiện. Ưu tiên sinh viên ngành CN Nhiệt – Lạnh.', thumbnail: 'orientation photo' },
];

const ACTIVITIES = [
  { title: 'Seminar: Refrigerants thế hệ mới', event_date: '2026-06-15', cover_image: 'event photo 1', category_id: 5 },
  { title: 'Field trip: Chiller plant Saigon Centre', event_date: '2026-05-20', cover_image: 'event photo 2', category_id: 6 },
  { title: 'Cuộc thi thiết kế HVAC sinh viên', event_date: '2026-04-10', cover_image: 'event photo 3', category_id: 7 },
  { title: 'Workshop Revit MEP cơ bản', event_date: '2026-03-05', cover_image: 'event photo 4', category_id: 2 },
  { title: 'Ngày hội định hướng nghề nghiệp', event_date: '2026-02-28', cover_image: 'event photo 5', category_id: 5 },
  { title: 'Buổi sinh hoạt thành viên đầu tiên', event_date: '2026-01-15', cover_image: 'event photo 6', category_id: 5 },
];

const AWARDS = [
  { award_name: 'Outstanding New Student Branch', year: '2026', description: 'Ghi nhận chi hội mới hoạt động tích cực trong năm đầu thành lập.', category_id: 8 },
  { award_name: 'HVAC Design Competition – Top 5', year: '2026', description: 'Đội tuyển sinh viên IUH lọt Top 5 vòng khu vực với đồ án hệ VRF cho văn phòng.', category_id: 8 },
  { award_name: 'Best Student Presentation', year: '2025', description: 'Giải trình bày xuất sắc tại hội nghị sinh viên nghiên cứu khoa học khối kỹ thuật nhiệt.', category_id: 8 },
  { award_name: 'Community Service Recognition', year: '2025', description: 'Ghi nhận đóng góp trong chương trình bảo trì điều hòa miễn phí cho trường tiểu học địa phương.', category_id: 8 },
];

setTimeout(() => {
  db.serialize(() => {
    POSTS.forEach(p => {
      db.run(`INSERT INTO news (title, publish_date, category_id, content, thumbnail) VALUES (?,?,?,?,?)`, [p.title, p.publish_date, p.category_id, p.content, p.thumbnail]);
    });
    ACTIVITIES.forEach(a => {
      db.run(`INSERT INTO activities (title, event_date, cover_image, category_id) VALUES (?,?,?,?)`, [a.title, a.event_date, a.cover_image, a.category_id]);
    });
    AWARDS.forEach(a => {
      db.run(`INSERT INTO awards (award_name, year, description, category_id) VALUES (?,?,?,?)`, [a.award_name, a.year, a.description, a.category_id]);
    });
    console.log('Seeding complete.');
  });
}, 1000);
