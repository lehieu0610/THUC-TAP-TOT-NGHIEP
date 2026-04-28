import React from 'react';
import { Plus, MoreVertical, UploadCloud } from 'lucide-react';

const AdminKnowledge = () => {
  return (
    <div className="page-content" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="page-header" style={{ padding: '24px 28px' }}>
        <div>
          <h1 className="page-title">AI Knowledge Base (RAG)</h1>
          <p className="page-subtitle" style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: 11, marginTop: 4 }}>TRAINING DATA FOR TRAVEL MODELS</p>
        </div>
        <button className="btn-primary" style={{ background: '#3B82F6' }}>
          <Plus size={16} /> Tải lên tài liệu
        </button>
      </div>

      <div className="page-body" style={{ padding: '24px 28px', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginBottom: 32 }}>
          <div className="card" style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>TÀI LIỆU ĐÃ HỌC</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'baseline', gap: 6 }}>
              124 <span style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 500 }}>files</span>
            </div>
          </div>
          <div className="card" style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>DUNG LƯỢNG VECTOR</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)' }}>1.2 GB</div>
          </div>
          <div className="card" style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>TRẠNG THÁI INDEXING</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#3fb950', display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#3fb950' }} />
              Đã cập nhật
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {/* File 1 */}
          <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 16, right: 16, color: 'var(--text-secondary)', cursor: 'pointer' }}>
              <MoreVertical size={16} />
            </div>
            <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(248,81,73,0.1)', color: '#f85149', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, fontSize: 12, fontWeight: 700 }}>
              PDF
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 4 }}>Chinh-sach-Visa-2026.pdf</div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 24 }}>Dung lượng: 2.4MB • 42 trang</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
              <span style={{ fontSize: 10, fontWeight: 600, color: '#3fb950', background: 'rgba(63,185,80,0.1)', padding: '2px 8px', borderRadius: 4, letterSpacing: '0.5px' }}>SYNCED</span>
              <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>12/04/2026</span>
            </div>
          </div>

          {/* File 2 */}
          <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 16, right: 16, color: 'var(--text-secondary)', cursor: 'pointer' }}>
              <MoreVertical size={16} />
            </div>
            <div style={{ width: 40, height: 40, borderRadius: 8, background: 'rgba(59,130,246,0.1)', color: '#3B82F6', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, fontSize: 12, fontWeight: 700 }}>
              XLS
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 4 }}>Doi-tac-Landtour-Chau-Au.xlsx</div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 24 }}>Dung lượng: 1.1MB • 850 dòng</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
              <span style={{ fontSize: 10, fontWeight: 600, color: '#3fb950', background: 'rgba(63,185,80,0.1)', padding: '2px 8px', borderRadius: 4, letterSpacing: '0.5px' }}>SYNCED</span>
              <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>10/04/2026</span>
            </div>
          </div>

          {/* File 3 Processing */}
          <div className="card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', position: 'relative', border: '1px solid #3B82F6', background: 'rgba(59,130,246,0.02)' }}>
            <div style={{ width: 40, height: 40, borderRadius: 8, background: '#3B82F6', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
              <UploadCloud size={20} />
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'white', marginBottom: 16 }}>Contract-Terms-V3.docx</div>
            <div style={{ width: '100%', height: 4, background: 'var(--border-color)', borderRadius: 2, marginBottom: 8, overflow: 'hidden' }}>
              <div style={{ width: '60%', height: '100%', background: '#3B82F6', borderRadius: 2 }} />
            </div>
            <div style={{ fontSize: 10, color: 'var(--text-secondary)', letterSpacing: '1px', textTransform: 'uppercase' }}>PROCESSING...</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminKnowledge;
