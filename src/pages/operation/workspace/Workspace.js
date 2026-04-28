import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, MoreHorizontal, Plane, Building2, RefreshCcw } from 'lucide-react';

const DAY1_EVENTS = [
  {
    time: '22:30',
    icon: <Plane size={16} />,
    iconBg: 'rgba(59,130,246,0.15)',
    iconColor: '#3B82F6',
    title: 'Chuyến bay VN19 đi Paris (CDG)',
    sub: 'Hãng hàng không Vietnam Airlines',
    action: null,
    aiNote: null,
  },
  {
    time: '12:00',
    icon: <Building2 size={16} />,
    iconBg: 'rgba(124,58,237,0.15)',
    iconColor: '#7c3aed',
    title: 'Nhận phòng Pullman Paris Tour Eiffel',
    sub: null,
    action: 'ĐỔI PHƯƠNG ÁN',
    aiNote: '✦ Đề xuất bởi AI (Gần điểm tham quan sáng mai)',
  },
];

const Workspace = () => {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState('A');

  return (
    <div className="form-page">
      {/* Topbar */}
      <div className="form-topbar" style={{ background: '#0d1117' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 11, color: '#7d8590', fontWeight: 500 }}>REQ#2026-001</span>
          <span style={{ color: '#21262d' }}>•</span>
          <span style={{ fontWeight: 700, fontSize: 16, color: '#e6edf3' }}>Xây dựng Tour: Châu Âu Cổ Kính</span>
          <span style={{
            background: 'rgba(210,153,34,0.12)', color: '#d29922',
            fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 5,
            border: '1px solid rgba(210,153,34,0.25)'
          }}>ĐANG SOẠN THẢO</span>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button
            style={{ background: 'none', border: 'none', color: '#7d8590', cursor: 'pointer', fontSize: 13, fontFamily: 'inherit' }}
            onClick={() => navigate('/work-queue')}
          >Hủy</button>
          <button className="btn-secondary">Lưu nháp</button>
          <button className="btn-primary" style={{ background: '#7c3aed' }}>HOÀN TẤT & GỬI SALES</button>
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* Left: AI Copilot */}
        <div style={{ width: 280, flexShrink: 0, background: '#0d1117', borderRight: '1px solid #21262d', display: 'flex', flexDirection: 'column', overflowY: 'auto', padding: '20px 16px' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#7c3aed', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16 }}>
            <span>🤖</span> AI COPILOT
          </div>

          {/* Parameters */}
          <div style={{ background: '#161b27', border: '1px solid #21262d', borderRadius: 8, padding: '12px 14px', marginBottom: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#7d8590', marginBottom: 10 }}>THAM SỐ TỪ SALES</div>
            {[['Ngân sách:', '85Tr/Pax'], ['Nhịp độ:', 'Thong thả'], ['Tiêu chuẩn:', '5 Sao']].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8, color: '#7d8590' }}>
                <span>{k}</span><span style={{ color: '#e6edf3', fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </div>

          {/* Options */}
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#7d8590', marginBottom: 10 }}>PHƯƠNG ÁN ĐỀ XUẤT</div>

          <div
            onClick={() => setSelectedOption('A')}
            style={{
              background: selectedOption === 'A' ? 'rgba(124,58,237,0.1)' : '#161b27',
              border: `1px solid ${selectedOption === 'A' ? '#7c3aed' : '#21262d'}`,
              borderRadius: 8, padding: '12px 14px', marginBottom: 10, cursor: 'pointer',
              position: 'relative'
            }}
          >
            <div style={{ position: 'absolute', top: 10, right: 10, background: '#7c3aed', color: '#fff', fontSize: 9, fontWeight: 700, padding: '2px 6px', borderRadius: 4 }}>KHUYẾN DÙNG</div>
            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 6, color: '#e6edf3' }}>Option A: Nghỉ dưỡng sâu</div>
            <div style={{ fontSize: 12, color: '#7d8590', lineHeight: 1.5, marginBottom: 8 }}>Tối ưu cho người lớn tuổi, ít di chuyển xa, lưu trú khách sạn trung tâm.</div>
            <div style={{ fontSize: 12, color: '#3fb950', fontWeight: 600 }}>Khả thi: 98%</div>
          </div>

          <div
            onClick={() => setSelectedOption('B')}
            style={{
              background: selectedOption === 'B' ? 'rgba(124,58,237,0.1)' : '#161b27',
              border: `1px solid ${selectedOption === 'B' ? '#7c3aed' : '#21262d'}`,
              borderRadius: 8, padding: '12px 14px', marginBottom: 16, cursor: 'pointer'
            }}
          >
            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 6, color: '#e6edf3' }}>Option B: Trải nghiệm Văn hóa</div>
            <div style={{ fontSize: 12, color: '#7d8590', lineHeight: 1.5 }}>Nhiều hoạt động trải nghiệm thực tế, nhịp độ di chuyển nhanh hơn.</div>
          </div>

          <button
            style={{
              width: '100%', background: 'transparent', border: '1px solid #21262d',
              color: '#7d8590', borderRadius: 7, padding: '10px', fontSize: 13, fontWeight: 500,
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: 6, fontFamily: 'inherit', transition: 'all 0.15s'
            }}
          >
            <RefreshCcw size={14} /> YÊU CẦU AI TẠO LẠI
          </button>
        </div>

        {/* Right: Timeline Editor */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '28px 36px' }}>

          {/* Day 1 */}
          <div style={{ marginBottom: 36 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#3B82F6', flexShrink: 0 }} />
              <h2 style={{ fontSize: 20, fontWeight: 700 }}>Ngày 1: Hà Nội - Paris</h2>
              <button style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: '#7d8590' }}><MoreHorizontal size={18} /></button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {DAY1_EVENTS.map((ev, i) => (
                <div key={i} style={{ background: '#161b27', border: '1px solid #21262d', borderRadius: 8, padding: '14px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#3B82F6', flexShrink: 0, width: 44 }}>{ev.time}</span>
                    <div style={{ width: 30, height: 30, borderRadius: 6, background: ev.iconBg, color: ev.iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {ev.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, color: '#e6edf3', marginBottom: 2 }}>{ev.title}</div>
                      {ev.sub && <div style={{ fontSize: 12, color: '#7d8590' }}>{ev.sub}</div>}
                      {ev.aiNote && <div style={{ fontSize: 11, color: '#7c3aed', marginTop: 4 }}>{ev.aiNote}</div>}
                    </div>
                    {ev.action && (
                      <button style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.3)', color: '#a78bfa', fontSize: 11, fontWeight: 700, padding: '5px 10px', borderRadius: 5, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: 'inherit' }}>
                        {ev.action}
                      </button>
                    )}
                  </div>
                </div>
              ))}

              <button style={{
                background: 'transparent', border: '1px dashed #21262d', borderRadius: 8, padding: '12px 16px',
                color: '#7d8590', fontSize: 13, cursor: 'pointer', display: 'flex', alignItems: 'center',
                gap: 8, fontFamily: 'inherit', width: '100%', justifyContent: 'center'
              }}>
                <Plus size={14} /> Thêm hoạt động/dịch vụ
              </button>
            </div>
          </div>

          {/* Day 2 */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#3B82F6', flexShrink: 0 }} />
              <h2 style={{ fontSize: 20, fontWeight: 700 }}>Ngày 2: Khám phá Kinh đô Ánh sáng</h2>
            </div>

            <div style={{
              background: '#161b27', border: '1px dashed #21262d', borderRadius: 8, padding: '48px 16px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column',
              gap: 10, color: '#7d8590'
            }}>
              <div style={{ opacity: 0.4 }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
              </div>
              <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase' }}>KÉO THẢ CÁC ĐIỂM THAM QUAN TỪ KHO DỮ LIỆU</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Workspace;
