import React from 'react';
import { Search, Plus, Edit2, Trash2, CloudLightning } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminReferenceData = () => {
  const navigate = useNavigate();

  return (
    <div className="page-content" style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <div className="page-header" style={{ padding: '24px 28px', borderBottom: 'none' }}>
        <div>
          <h1 className="page-title">AI Reference Data</h1>
          <p className="page-subtitle" style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: 11, marginTop: 4 }}>MASTER DATA FOR AI ITINERARY GENERATION</p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn-secondary">
            <CloudLightning size={16} /> Đồng bộ từ ERP
          </button>
          <button className="btn-primary" style={{ background: '#3B82F6' }} onClick={() => navigate('/admin/reference/create')}>
            <Plus size={16} /> Thêm dữ liệu gốc
          </button>
        </div>
      </div>

      <div style={{ padding: '0 28px', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', gap: 32 }}>
          <div style={{ padding: '12px 0', borderBottom: '2px solid #3B82F6', color: 'white', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>Khách sạn (542)</div>
          <div style={{ padding: '12px 0', color: 'var(--text-secondary)', fontWeight: 500, fontSize: 13, cursor: 'pointer' }}>Điểm tham quan (1,200)</div>
          <div style={{ padding: '12px 0', color: 'var(--text-secondary)', fontWeight: 500, fontSize: 13, cursor: 'pointer' }}>Nhà hàng (320)</div>
          <div style={{ padding: '12px 0', color: 'var(--text-secondary)', fontWeight: 500, fontSize: 13, cursor: 'pointer' }}>Đối tác Landtour (45)</div>
        </div>
      </div>

      <div className="page-body" style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div className="toolbar" style={{ border: 'none', padding: '0 0 24px 0', gap: 16 }}>
          <div className="search-input-wrap" style={{ flex: 1, maxWidth: 400 }}>
            <Search size={16} />
            <input type="text" className="search-input" placeholder="Tìm kiếm dữ liệu tham chiếu..." style={{ width: '100%', background: 'transparent' }} />
          </div>
          <select className="form-input" style={{ width: 160, background: 'transparent' }}>
            <option>Hạng sao: Tất cả</option>
          </select>
          <select className="form-input" style={{ width: 180, background: 'transparent' }}>
            <option>Thị trường: Tất cả</option>
          </select>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {/* Card 1 */}
          <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div style={{ width: 44, height: 44, borderRadius: 8, background: 'rgba(59,130,246,0.1)', color: '#3B82F6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
              </div>
              <div style={{ color: 'white', letterSpacing: 2 }}>★★★★★</div>
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'white', marginBottom: 8 }}>Pullman Paris Tour Eiffel</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 24 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              18 Avenue De Suffren, Paris, France
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: '#3fb950', background: 'rgba(63,185,80,0.1)', padding: '4px 8px', borderRadius: 4, letterSpacing: '0.5px' }}>AI Verified</span>
              <div style={{ display: 'flex', gap: 12, color: 'var(--text-secondary)' }}>
                <button style={{ color: 'inherit', cursor: 'pointer' }}><Edit2 size={16} /></button>
                <button style={{ color: 'inherit', cursor: 'pointer' }}><Trash2 size={16} /></button>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div style={{ width: 44, height: 44, borderRadius: 8, background: 'rgba(59,130,246,0.1)', color: '#3B82F6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
              </div>
              <div style={{ color: 'white', letterSpacing: 2 }}>★★★★<span style={{ color: 'var(--text-secondary)' }}>☆</span></div>
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'white', marginBottom: 8 }}>Hotel Bernina Geneva</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 24 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              27 Place de Cornavin, Geneva, CH
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
              <span style={{ fontSize: 10, fontWeight: 700, color: '#3fb950', background: 'rgba(63,185,80,0.1)', padding: '4px 8px', borderRadius: 4, letterSpacing: '0.5px' }}>AI Verified</span>
              <div style={{ display: 'flex', gap: 12, color: 'var(--text-secondary)' }}>
                <button style={{ color: 'inherit', cursor: 'pointer' }}><Edit2 size={16} /></button>
                <button style={{ color: 'inherit', cursor: 'pointer' }}><Trash2 size={16} /></button>
              </div>
            </div>
          </div>

          {/* Card Add */}
          <div onClick={() => navigate('/admin/reference/create')} style={{ border: '1px dashed var(--border-color)', borderRadius: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', minHeight: 200, color: 'var(--text-secondary)', transition: 'all 0.2s' }} onMouseEnter={(e) => {e.currentTarget.style.borderColor = '#3B82F6'; e.currentTarget.style.color = '#3B82F6';}} onMouseLeave={(e) => {e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.color = 'var(--text-secondary)';}}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', border: '1px dashed currentColor', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <Plus size={20} />
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>THÊM DỊCH VỤ THỦ CÔNG</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReferenceData;
