import React from 'react';
import { ChevronRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminReferenceForm = () => {
  const navigate = useNavigate();

  return (
    <div className="form-page">
      <div className="form-topbar" style={{ padding: '20px 28px' }}>
        <div className="form-breadcrumb">
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/admin/reference')}>Dữ liệu tham chiếu</span>
          <ChevronRight size={14} />
          <span className="form-breadcrumb-active">Thêm dịch vụ mới</span>
        </div>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <button style={{ color: 'var(--text-secondary)', fontSize: 13, cursor: 'pointer' }} onClick={() => navigate('/admin/reference')}>Hủy</button>
          <button className="btn-primary" style={{ background: '#3B82F6', padding: '8px 20px' }}>
            <Check size={16} /> Lưu dữ liệu
          </button>
        </div>
      </div>

      <div className="form-scroll-area">
        <div className="form-inner">
          <div className="form-section-card" style={{ marginTop: 0, marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 700, color: '#3B82F6', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 24 }}>
              <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#3B82F6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }}>1</div>
              THÔNG TIN CƠ BẢN
            </div>

            <div className="form-col-full">
              <label className="form-label" style={{ textTransform: 'uppercase', fontSize: 10, letterSpacing: '0.5px', fontWeight: 600 }}>TÊN DỊCH VỤ / KHÁCH SẠN</label>
              <input type="text" className="form-input" placeholder="VD: Pullman Paris Tour Eiffel" style={{ background: 'var(--bg-main)' }} />
            </div>

            <div className="form-row">
              <div className="form-col">
                <label className="form-label" style={{ textTransform: 'uppercase', fontSize: 10, letterSpacing: '0.5px', fontWeight: 600 }}>LOẠI HÌNH</label>
                <select className="form-input" style={{ background: 'var(--bg-main)' }}>
                  <option>Khách sạn (Accommodation)</option>
                </select>
              </div>
              <div className="form-col">
                <label className="form-label" style={{ textTransform: 'uppercase', fontSize: 10, letterSpacing: '0.5px', fontWeight: 600 }}>TIÊU CHUẨN (HẠNG SAO)</label>
                <select className="form-input" style={{ background: 'var(--bg-main)' }}>
                  <option>5 Sao</option>
                </select>
              </div>
            </div>

            <div className="form-col-full" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ textTransform: 'uppercase', fontSize: 10, letterSpacing: '0.5px', fontWeight: 600 }}>ĐỊA CHỈ CHI TIẾT</label>
              <input type="text" className="form-input" placeholder="Số nhà, tên đường, thành phố, quốc gia..." style={{ background: 'var(--bg-main)' }} />
            </div>
          </div>

          <div className="form-section-card" style={{ background: 'rgba(59,130,246,0.02)', border: '1px solid rgba(59,130,246,0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 700, color: '#3B82F6', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 24 }}>
              <div style={{ width: 16, height: 16, borderRadius: '50%', background: '#3B82F6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }}>2</div>
              AI METADATA (DỮ LIỆU CHO AI GỢI Ý)
            </div>

            <div className="form-col-full">
              <label className="form-label" style={{ textTransform: 'uppercase', fontSize: 10, letterSpacing: '0.5px', fontWeight: 600 }}>TỪ KHÓA ĐẶC TRƯNG (TAGS)</label>
              <input type="text" className="form-input" placeholder="VD: view tháp Eiffel, sang trọng, gần metro, phù hợp người già..." style={{ background: 'var(--bg-main)' }} />
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontStyle: 'italic', marginTop: 8 }}>* AI sẽ dùng các từ khóa này để khớp với yêu cầu của khách hàng.</div>
            </div>

            <div className="form-col-full" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ textTransform: 'uppercase', fontSize: 10, letterSpacing: '0.5px', fontWeight: 600 }}>MÔ TẢ TÓM TẮT CHO AI</label>
              <textarea className="form-textarea" placeholder="Nhập mô tả ngắn gọn về ưu điểm nổi bật của dịch vụ này..." style={{ background: 'var(--bg-main)', minHeight: 100 }}></textarea>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReferenceForm;
