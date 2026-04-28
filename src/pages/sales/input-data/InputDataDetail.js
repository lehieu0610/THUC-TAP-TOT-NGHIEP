import React from 'react';
import { useParams } from 'react-router-dom';
import { FileText, Send, MapPin, Building, Utensils, Bus } from 'lucide-react';

const InputDataDetail = () => {
  const { id } = useParams();
  const tourId = id ? `#${id}` : '#ITN-2026-001';

  return (
    <div className="form-page">
      {/* Topbar */}
      <div className="form-topbar">
        <div className="form-breadcrumb">
          <span>Quản lý lịch trình</span>
          <span style={{ margin: '0 4px', opacity: 0.5 }}>›</span>
          <span className="form-breadcrumb-active">Chi tiết {tourId}</span>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-secondary"><FileText size={15} /> Xuất PDF</button>
          <button className="btn-primary"><Send size={15} /> Gửi khách hàng</button>
        </div>
      </div>

      {/* Scroll area */}
      <div className="form-scroll-area" style={{ alignItems: 'flex-start' }}>
        <div style={{ width: '100%', maxWidth: 1060 }}>
          <div className="detail-layout">

            {/* Timeline column */}
            <div className="detail-main">
              <h1 className="detail-title">Cung đường vàng Nhật Bản:<br />Tokyo - Fuji - Kyoto - Osaka</h1>
              <p className="detail-meta">
                Thời gian: <span>6 Ngày 5 Đêm</span> &nbsp;•&nbsp; Khách hàng: <span>Nguyễn Văn A</span>
              </p>

              <div className="timeline">
                {/* Day 1 */}
                <div className="timeline-item">
                  <div className="timeline-day-marker">1</div>
                  <div className="timeline-card">
                    <div className="timeline-card-header">
                      <span className="timeline-card-title">Ngày 01: Đà Nẵng - Tokyo</span>
                      <span className="timeline-card-location"><MapPin size={12} /> Di chuyển quốc tế</span>
                    </div>
                    <div className="timeline-events">
                      <div className="timeline-event">
                        <span className="timeline-event-time">21:00</span>
                        <span className="timeline-event-desc">Tập trung tại sân bay Đà Nẵng, làm thủ tục chuyến bay đi <strong>Tokyo</strong>.</span>
                      </div>
                      <div className="timeline-event">
                        <span className="timeline-event-time">23:30</span>
                        <span className="timeline-event-desc">Cất cánh. Nghỉ đêm và dùng bữa nhẹ trên máy bay.</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Day 2 */}
                <div className="timeline-item">
                  <div className="timeline-day-marker">2</div>
                  <div className="timeline-card">
                    <div className="timeline-card-header">
                      <span className="timeline-card-title">Ngày 02: Khám phá Tokyo</span>
                      <span className="timeline-card-location"><MapPin size={12} /> Tokyo City Tour</span>
                    </div>
                    <div className="timeline-events">
                      <div className="timeline-event">
                        <span className="timeline-event-time">08:00</span>
                        <span className="timeline-event-desc">Hạ cánh tại sân bay Haneda, xe đón đoàn đi ăn sáng và bắt đầu tham quan.</span>
                      </div>
                      <div className="timeline-event">
                        <span className="timeline-event-time">10:00</span>
                        <span className="timeline-event-desc"><strong>Chùa Asakusa Kannon:</strong> Ngôi chùa cổ nhất Tokyo với biểu tượng lồng đèn đỏ khổng lồ.</span>
                      </div>
                      <div className="timeline-event">
                        <span className="timeline-event-time">14:00</span>
                        <span className="timeline-event-desc"><strong>Tháp Tokyo Skytree:</strong> Chụp hình lưu niệm tại tháp truyền hình cao nhất thế giới.</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right sidebar */}
            <div className="detail-sidebar">
              {/* Tóm tắt dịch vụ */}
              <div className="info-card">
                <div className="info-card-title">TÓM TẮT DỊCH VỤ</div>
                <div className="info-card-item">
                  <div style={{ color: '#d29922', marginTop: 2, flexShrink: 0 }}><Building size={16} /></div>
                  <div>
                    <div className="info-card-item-label">Tiêu chuẩn Khách sạn</div>
                    <div className="info-card-item-value">4 Sao (Quốc tế)</div>
                  </div>
                </div>
                <div className="info-card-item">
                  <div style={{ color: '#f85149', marginTop: 2, flexShrink: 0 }}><Utensils size={16} /></div>
                  <div>
                    <div className="info-card-item-label">Chế độ ăn uống</div>
                    <div className="info-card-item-value">Full board (Sáng/Trưa/Tối)</div>
                  </div>
                </div>
                <div className="info-card-item">
                  <div style={{ color: '#3fb950', marginTop: 2, flexShrink: 0 }}><Bus size={16} /></div>
                  <div>
                    <div className="info-card-item-label">Vận chuyển</div>
                    <div className="info-card-item-value">Xe du lịch 45 chỗ đời mới</div>
                  </div>
                </div>
                <div className="divider" />
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>Ngân sách dự kiến</div>
                <div className="budget-amount">85,000,000 VNĐ</div>
              </div>

              {/* Ghi chú từ AI */}
              <div className="ai-note-card">
                <div className="ai-note-title">✨ GHI CHÚ TỪ AI</div>
                <p className="ai-note-text">
                  Lịch trình được tối ưu hóa theo nhịp độ "Chậm" phù hợp với đoàn khách gia đình. Các điểm tham quan được sắp xếp theo bán kính di chuyển dưới 50km/ngày để đảm bảo sức khỏe cho người cao tuổi trong đoàn.
                </p>
              </div>

              {/* Phiên bản */}
              <div className="info-card">
                <div className="info-card-title">CÁC PHIÊN BẢN</div>
                <div className="version-item active">V2.1 - Hiện tại <span style={{ fontSize: 11, fontWeight: 400, color: 'var(--text-secondary)' }}>(13/04/2026)</span></div>
                <div className="version-item">V1.0 - Bản gốc <span style={{ fontSize: 11, fontWeight: 400, color: 'var(--text-secondary)' }}>(12/04/2026)</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InputDataDetail;
