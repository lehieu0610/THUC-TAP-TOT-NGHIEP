import React, { useState } from 'react';
import { Save, Bot, Network } from 'lucide-react';

const AdminAIConfig = () => {
  const [model, setModel] = useState('openai');
  const [routeSimple, setRouteSimple] = useState(true);
  const [useRag, setUseRag] = useState(true);

  return (
    <div className="page-content" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="page-header" style={{ padding: '24px 28px' }}>
        <div>
          <h1 className="page-title">Cấu hình Model AI</h1>
        </div>
        <button className="btn-primary" style={{ background: '#3B82F6' }}>
          <Save size={16} /> Lưu cấu hình
        </button>
      </div>

      <div className="page-body" style={{ maxWidth: 900, margin: '0 auto', width: '100%', padding: '32px 28px' }}>
        
        {/* Model Selection */}
        <div className="card" style={{ padding: 24, marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <div style={{ background: 'rgba(59,130,246,0.1)', color: '#3B82F6', padding: 8, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={18} />
            </div>
            <h2 style={{ fontSize: 16, fontWeight: 600 }}>Lựa chọn Model mặc định</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            <div 
              onClick={() => setModel('openai')}
              style={{ padding: 20, borderRadius: 10, border: `1px solid ${model === 'openai' ? '#3B82F6' : 'var(--border-color)'}`, background: model === 'openai' ? 'rgba(59,130,246,0.05)' : 'var(--bg-main)', cursor: 'pointer', position: 'relative' }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: model === 'openai' ? '#3fb950' : 'var(--text-secondary)', position: 'absolute', top: 16, right: 16 }} />
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>OPENAI</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>GPT-4o (Omni)</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.4 }}>Thông minh nhất, hỗ trợ xử lý lịch trình phức tạp.</div>
            </div>

            <div 
              onClick={() => setModel('google')}
              style={{ padding: 20, borderRadius: 10, border: `1px solid ${model === 'google' ? '#3B82F6' : 'var(--border-color)'}`, background: model === 'google' ? 'rgba(59,130,246,0.05)' : 'var(--bg-main)', cursor: 'pointer', position: 'relative' }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: model === 'google' ? '#3fb950' : 'var(--text-secondary)', position: 'absolute', top: 16, right: 16 }} />
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>GOOGLE</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>Gemini 1.5 Pro</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.4 }}>Khả năng đọc hiểu tài liệu Land tour cực lớn (Context window).</div>
            </div>

            <div 
              onClick={() => setModel('anthropic')}
              style={{ padding: 20, borderRadius: 10, border: `1px solid ${model === 'anthropic' ? '#3B82F6' : 'var(--border-color)'}`, background: model === 'anthropic' ? 'rgba(59,130,246,0.05)' : 'var(--bg-main)', cursor: 'pointer', position: 'relative' }}
            >
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: model === 'anthropic' ? '#3fb950' : 'var(--text-secondary)', position: 'absolute', top: 16, right: 16 }} />
              <div style={{ fontSize: 11, color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 8 }}>ANTHROPIC</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>Claude 3.5 Sonnet</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.4 }}>Văn phong lịch trình tự nhiên, giống người thật nhất.</div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 24, marginBottom: 24 }}>
          {/* Temperature */}
          <div className="card" style={{ flex: 1, padding: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
              <div style={{ color: '#3B82F6' }}>
                <Network size={20} />
              </div>
              <h2 style={{ fontSize: 14, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>ĐỘ SÁNG TẠO (TEMPERATURE)</h2>
            </div>
            
            <div style={{ padding: '20px 10px' }}>
              <input type="range" min="0" max="100" defaultValue="70" style={{ width: '100%', accentColor: '#3B82F6', height: 4, background: 'var(--border-color)', outline: 'none', appearance: 'none', borderRadius: 2 }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, fontSize: 11, fontWeight: 600 }}>
                <span style={{ color: 'var(--text-secondary)', textTransform: 'uppercase' }}>CHÍNH XÁC (0.0)</span>
                <span style={{ color: '#3B82F6', textTransform: 'uppercase' }}>MẶC ĐỊNH (0.7)</span>
                <span style={{ color: 'var(--text-secondary)', textTransform: 'uppercase' }}>SÁNG TẠO (1.0)</span>
              </div>
            </div>
            
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', fontStyle: 'italic', marginTop: 16 }}>* Mức 0.7 là tỉ lệ cân bằng lý tưởng cho việc lên tour du lịch.</p>
          </div>

          {/* Smart Routing */}
          <div className="card" style={{ flex: 1, padding: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
              <div style={{ color: '#3B82F6' }}>
                <Network size={20} />
              </div>
              <h2 style={{ fontSize: 14, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>ĐỊNH TUYẾN THÔNG MINH</h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-main)', padding: '16px', borderRadius: 8, border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: 13, color: 'var(--text-primary)' }}>Tự động chọn Model giá rẻ cho tour đơn giản</span>
                <div 
                  onClick={() => setRouteSimple(!routeSimple)} 
                  style={{ width: 36, height: 20, background: routeSimple ? '#3B82F6' : 'var(--bg-card-hover)', borderRadius: 10, position: 'relative', cursor: 'pointer', transition: 'all 0.2s' }}
                >
                  <div style={{ width: 16, height: 16, background: 'white', borderRadius: '50%', position: 'absolute', top: 2, left: routeSimple ? 'calc(100% - 18px)' : 2, transition: 'all 0.2s' }} />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-main)', padding: '16px', borderRadius: 8, border: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: 13, color: 'var(--text-primary)' }}>Sử dụng dữ liệu huấn luyện riêng (RAG)</span>
                <div 
                  onClick={() => setUseRag(!useRag)} 
                  style={{ width: 36, height: 20, background: useRag ? '#3B82F6' : 'var(--bg-card-hover)', borderRadius: 10, position: 'relative', cursor: 'pointer', transition: 'all 0.2s' }}
                >
                  <div style={{ width: 16, height: 16, background: 'white', borderRadius: '50%', position: 'absolute', top: 2, left: useRag ? 'calc(100% - 18px)' : 2, transition: 'all 0.2s' }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* API Endpoint Config */}
        <div className="card" style={{ padding: 24 }}>
          <h2 style={{ fontSize: 14, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 20 }}>CẤU HÌNH API ENDPOINT</h2>
          
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8, textTransform: 'uppercase' }}>OPENAI SECRET KEY</label>
            <div style={{ display: 'flex', gap: 12 }}>
              <input type="password" value="sk-................................................" readOnly className="form-input" style={{ flex: 1, fontFamily: 'monospace', fontSize: 14, letterSpacing: 2 }} />
              <button className="btn-secondary">Kiểm tra kết nối</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAIConfig;
