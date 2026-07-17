const db = require('./src/config/database');

const ACTIVITIES = [
  { 
    title: 'Chương trình nghiên cứu và phát triển giải pháp nhiệt thông minh 2026', 
    event_date: '2026-03-15', 
    description: 'Thermocore Engineering triển khai chương trình nghiên cứu các công nghệ quản lý nhiệt tiên tiến, tập trung vào tối ưu hiệu suất năng lượng và nâng cao độ bền cho các hệ thống công nghiệp.',
    cover_image: 'activity-1'
  },
  { 
    title: 'Hội thảo công nghệ Thermal Management Solutions', 
    event_date: '2026-05-20', 
    description: 'Sự kiện kết nối các kỹ sư, chuyên gia và đối tác nhằm chia sẻ kiến thức về công nghệ kiểm soát nhiệt, vật liệu mới và các giải pháp kỹ thuật hiện đại.',
    cover_image: 'activity-2'
  }
];

const AWARDS = [
  { 
    award_name: 'Giải thưởng Đổi mới Công nghệ Kỹ thuật', 
    year: '2026', 
    organization: 'Hiệp hội Kỹ thuật Công nghệ Việt Nam',
    description: 'Vinh danh những đóng góp trong việc phát triển các giải pháp kỹ thuật tối ưu năng lượng và nâng cao hiệu suất hệ thống.'
  },
  { 
    award_name: 'Top 10 Dự án Kỹ thuật Tiềm năng', 
    year: '2025', 
    organization: 'Vietnam Engineering Innovation Awards',
    description: 'Được công nhận là một trong những dự án có khả năng ứng dụng cao trong lĩnh vực công nghệ nhiệt.'
  }
];

const HALL_OF_FAME = [
  {
    full_name: 'Nguyễn Minh Anh',
    position: 'Trưởng nhóm nghiên cứu Thermal Technology',
    achievements: 'Đóng góp quan trọng trong việc phát triển các mô hình tối ưu hóa hệ thống làm mát.',
    biography: ''
  },
  {
    full_name: 'Trần Quốc Huy',
    position: 'Kỹ sư trưởng',
    achievements: 'Có nhiều đóng góp trong thiết kế và triển khai các giải pháp kỹ thuật cho dự án của tổ chức.',
    biography: ''
  }
];

const NEWS = [
  {
    title: 'Thermocore Engineering ra mắt nền tảng nghiên cứu công nghệ nhiệt thế hệ mới',
    publish_date: '2026-06-10',
    content: 'Thermocore Engineering chính thức giới thiệu định hướng phát triển các giải pháp công nghệ nhiệt thông minh, hướng tới hiệu quả năng lượng và phát triển bền vững.',
    thumbnail: 'news-1'
  },
  {
    title: 'Đội ngũ kỹ thuật Thermocore Engineering hoàn thành dự án nghiên cứu mới',
    publish_date: '2026-06-25',
    content: 'Dự án đánh dấu bước tiến quan trọng trong việc ứng dụng các công nghệ mô phỏng và tối ưu hóa hệ thống nhiệt.',
    thumbnail: 'news-2'
  }
];

setTimeout(() => {
  db.serialize(() => {
    // Clear old data for a clean slate
    db.run("DELETE FROM activities");
    db.run("DELETE FROM awards");
    db.run("DELETE FROM honored_people");
    db.run("DELETE FROM news");

    // Insert Activities
    ACTIVITIES.forEach(a => {
      db.run(`INSERT INTO activities (title, event_date, description, cover_image) VALUES (?,?,?,?)`, 
        [a.title, a.event_date, a.description, a.cover_image]);
    });

    // Insert Awards
    AWARDS.forEach(a => {
      db.run(`INSERT INTO awards (award_name, year, organization, description) VALUES (?,?,?,?)`, 
        [a.award_name, a.year, a.organization, a.description]);
    });

    // Insert Hall of Fame
    HALL_OF_FAME.forEach(h => {
      db.run(`INSERT INTO honored_people (full_name, position, achievements, biography) VALUES (?,?,?,?)`, 
        [h.full_name, h.position, h.achievements, h.biography]);
    });

    // Insert News
    NEWS.forEach(n => {
      db.run(`INSERT INTO news (title, publish_date, content, thumbnail) VALUES (?,?,?,?)`, 
        [n.title, n.publish_date, n.content, n.thumbnail]);
    });

    console.log('Vietnamese sample data seeded successfully.');
  });
}, 500);
