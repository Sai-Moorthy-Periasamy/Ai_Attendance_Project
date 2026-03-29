import React, { useMemo } from 'react';

const SmartInsights = ({ students }) => {
  const analysis = useMemo(() => {
    if (!students || students.length === 0) return null;

    const valid = students.filter(s => s.marks >= 0 && s.marks <= 100);
    const total = valid.length;
    if (total === 0) return null;

    const avg = valid.reduce((sum, s) => sum + parseFloat(s.marks || 0), 0) / total;
    const passed = valid.filter(s => s.marks >= 50).length;
    const passRate = ((passed / total) * 100).toFixed(1);
    const atRisk = valid.filter(s => s.marks < 40).length;

    return { avg: avg.toFixed(1), passRate, total, atRisk };
  }, [students]);

  if (!analysis) return null;

  return (
    <div style={{ background: 'white', borderRadius: 12, border: '1px solid #e8e8e8', padding: 24, marginBottom: 25 }}>
      <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', margin: '-24px -24px 20px -24px', padding: '18px 24px', borderRadius: '12px 12px 0 0', color: 'white' }}>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>Smart Insights</h3>
        <p style={{ margin: '4px 0 0', color: 'rgba(255,255,255,0.8)', fontSize: 13 }}>Live analysis — updates as marks change</p>
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, background: '#f5f5f5', borderRadius: 8, padding: '14px 18px', minWidth: 0 }}>
          <div style={{ fontSize: 12, color: '#888', marginBottom: 4 }}>Class average</div>
          <div style={{ fontSize: 22, fontWeight: 600, color: '#222' }}>{analysis.avg}</div>
        </div>
        <div style={{ flex: 1, background: '#f5f5f5', borderRadius: 8, padding: '14px 18px', minWidth: 0 }}>
          <div style={{ fontSize: 12, color: '#888', marginBottom: 4 }}>Pass rate</div>
          <div style={{ fontSize: 22, fontWeight: 600, color: '#222' }}>{analysis.passRate}%</div>
        </div>
        <div style={{ flex: 1, background: '#f5f5f5', borderRadius: 8, padding: '14px 18px', minWidth: 0 }}>
          <div style={{ fontSize: 12, color: '#888', marginBottom: 4 }}>Students at risk</div>
          <div style={{ fontSize: 22, fontWeight: 600, color: '#e74c3c' }}>{analysis.atRisk}</div>
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <div style={{ fontSize: 12, color: '#888', marginBottom: 6 }}>Live performance summary</div>
        <div style={{ display: 'flex', height: 12, borderRadius: 6, overflow: 'hidden', background: '#f0f0f0' }}>
          <div style={{ flexBasis: `${analysis.passRate}%`, height: '100%', background: '#27ae60', transition: 'all 0.3s ease' }} />
          <div style={{ flex: 1, height: '100%', background: '#e74c3c' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#888', marginTop: 4 }}>
          <span style={{ color: '#27ae60' }}>Passed {analysis.passRate}%</span>
          <span style={{ color: '#e74c3c' }}>Risk {100 - analysis.passRate}%</span>
        </div>
      </div>
    </div>
  );
};

export default SmartInsights;

