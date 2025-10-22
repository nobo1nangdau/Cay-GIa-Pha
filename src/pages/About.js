import React from "react";
import "../styles/About.scss"; // Import SCSS

const About = () => {
  return (
    <div className="about">
      <div className="about__header">
        <h1 className="about__title">Giới thiệu về Cây Gia Phả Online 🌟</h1>
        <p className="about__subtitle">Nơi kết nối cội nguồn, lưu giữ ngàn đời</p>
      </div>

      <div className="about__section about__section--mission">
        <h2 className="about__section-title">Sứ mệnh của chúng tôi</h2>
        <p className="about__section-text">
          Chúng tôi tin rằng **lịch sử gia đình** là một kho báu vô giá. Cây Gia Phả Online ra đời với sứ mệnh trở thành **cầu nối** giữa các thế hệ, giúp mọi thành viên trong gia đình dễ dàng **ghi chép, tổ chức** và **chia sẻ** nguồn cội của mình một cách sinh động và vĩnh cửu trên nền tảng số.
        </p>
      </div>

      <div className="about__features">
        <h2 className="about__features-title">Các tính năng nổi bật</h2>
        
        <div className="about__feature-list">
          <div className="about__feature-item">
            <span className="about__feature-icon">🌳</span>
            <h3 className="about__feature-heading">Trực quan và Dễ sử dụng</h3>
            <p className="about__feature-desc">Tạo và xem cây phả hệ với giao diện đồ họa trực quan, dễ dàng thêm thành viên và thiết lập mối quan hệ chỉ bằng vài cú nhấp chuột.</p>
          </div>

          <div className="about__feature-item">
            <span className="about__feature-icon">🔒</span>
            <h3 className="about__feature-heading">Bảo mật tuyệt đối</h3>
            <p className="about__feature-desc">Thông tin gia phả của bạn được mã hóa và bảo mật. Bạn toàn quyền kiểm soát ai có thể xem và chỉnh sửa dữ liệu.</p>
          </div>

          <div className="about__feature-item">
            <span className="about__feature-icon">📱</span>
            <h3 className="about__feature-heading">Truy cập mọi lúc, mọi nơi</h3>
            <p className="about__feature-desc">Quản lý và cập nhật dòng tộc của bạn trên mọi thiết bị, từ máy tính đến điện thoại thông minh, không giới hạn không gian và thời gian.</p>
          </div>
        </div>
      </div>

      <div className="about__cta-section">
        <p className="about__cta-text">
          Đừng để lịch sử gia đình trôi vào quên lãng. Hãy bắt đầu hành trình lưu giữ di sản của dòng tộc bạn ngay hôm nay!
        </p>
        <a href="/register" className="about__cta-button">Tạo Gia Phả Của Bạn</a>
      </div>
    </div>
  );
};

export default About;