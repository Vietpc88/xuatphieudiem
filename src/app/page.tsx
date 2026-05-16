"use client";

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, Settings, Download, Users, CheckCircle2, ChevronRight, X } from 'lucide-react';
import { parseExcel, StudentData } from '@/lib/excel';
import { exportToPDF } from '@/lib/pdf';
import ReportCard from '@/components/ReportCard';
import InvitationCard from '@/components/InvitationCard';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'report' | 'invitation'>('report');
  const [students, setStudents] = useState<StudentData[]>([]);
  const [loading, setLoading] = useState(false);
  const [config, setConfig] = useState({
    coQuanChuQuan: "UBND PHƯỜNG BÌNH ĐỊNH",
    truong: "TRƯỜNG THCS BÌNH ĐỊNH",
    namHoc: "2025 - 2026",
    lop: "6A7",
    diaPhuong: "Phường Bình Định",
    ngayKy: "18 tháng 5 năm 2024",
    gvcn: "Thái Thị Kim Hương",
    thoiGianHop: "7 giờ 00 phút, ngày 21 tháng 9 năm 2025",
    phongHop: "Phòng 10",
    lyDoHop: "Để họp cha mẹ học sinh đầu năm học 2025-2026.",
    signatureImg: null as string | null
  });
  const [selectedStudent, setSelectedStudent] = useState<StudentData | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSignatureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setConfig({ ...config, signatureImg: event.target?.result as string });
    };
    reader.readAsDataURL(file);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const buffer = await file.arrayBuffer();
      const data = parseExcel(buffer);
      setStudents(data);
    } catch (error) {
      console.error("Error parsing excel:", error);
      alert("Lỗi khi đọc file Excel. Vui lòng kiểm tra lại định dạng.");
    } finally {
      setLoading(false);
    }
  };

  const handleExportAll = async () => {
    if (students.length === 0) return;
    setLoading(true);
    try {
      const { default: html2canvas } = await import('html2canvas');
      const { default: jsPDF } = await import('jspdf');
      
      // Always use A4 portrait. For report: 1 per page. For invitation: 2 per page (top and bottom).
      const orientation = 'p';
      const format = 'a4';
      const pdf = new jsPDF(orientation, 'mm', format);
      
      for (let i = 0; i < students.length; i++) {
        const student = students[i];
        const elementId = activeTab === 'report' ? `report-card-hidden-${student.maHocSinh}` : `invitation-card-hidden-${student.maHocSinh}`;
        const element = document.getElementById(elementId);
        if (!element) continue;

        const canvas = await html2canvas(element, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: '#ffffff'
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.8);
        const imgWidth = 210;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        if (activeTab === 'report') {
          if (i > 0) pdf.addPage();
          pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight, undefined, 'FAST');
        } else {
          // Invitation: 2 per page
          const isEven = i % 2 === 0;
          if (i > 0 && isEven) pdf.addPage();
          
          const yOffset = isEven ? 0 : 148.5; // Top half: 0, Bottom half: 148.5
          pdf.addImage(imgData, 'JPEG', 0, yOffset, imgWidth, 148.5, undefined, 'FAST');
        }
      }
      
      const fileName = activeTab === 'report' ? `TatCaPhieuDiem_${config.lop}.pdf` : `TatCaGiayMoi_${config.lop}.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error("Lỗi xuất PDF:", error);
      alert("Có lỗi xảy ra khi xuất PDF.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="header-section"
        style={{ textAlign: 'center', marginBottom: '3rem' }}
      >
        <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem', background: 'linear-gradient(to right, #3b82f6, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Xuất Phiếu Điểm
        </h1>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>Tạo phiếu kết quả học tập chuyên nghiệp từ file Excel</p>
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: students.length > 0 ? '1fr 2fr' : '1fr', gap: '2rem' }}>
        
        {/* Left Column: Config & Upload */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <Settings size={20} color="#3b82f6" />
              <h2 style={{ fontSize: '1.2rem' }}>Cấu hình</h2>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
              <button 
                onClick={() => setActiveTab('report')}
                className={activeTab === 'report' ? 'btn-primary' : 'btn-secondary'}
                style={{ flex: 1, padding: '0.5rem', borderRadius: '8px' }}
              >Phiếu Điểm</button>
              <button 
                onClick={() => setActiveTab('invitation')}
                className={activeTab === 'invitation' ? 'btn-primary' : 'btn-secondary'}
                style={{ flex: 1, padding: '0.5rem', borderRadius: '8px' }}
              >Giấy Mời</button>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label>Cơ quan chủ quản</label>
                <input 
                  value={config.coQuanChuQuan} 
                  onChange={e => setConfig({...config, coQuanChuQuan: e.target.value})}
                />
              </div>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label>Trường</label>
                <input 
                  value={config.truong} 
                  onChange={e => setConfig({...config, truong: e.target.value})}
                />
              </div>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label>Năm học</label>
                <input 
                  value={config.namHoc} 
                  onChange={e => setConfig({...config, namHoc: e.target.value})}
                />
              </div>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label>Lớp</label>
                <input 
                  value={config.lop} 
                  onChange={e => setConfig({...config, lop: e.target.value})}
                />
              </div>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label>Địa phương</label>
                <input 
                  value={config.diaPhuong} 
                  onChange={e => setConfig({...config, diaPhuong: e.target.value})}
                />
              </div>
              <div className="input-group" style={{ marginBottom: 0 }}>
                <label>Ngày ký</label>
                <input 
                  value={config.ngayKy} 
                  onChange={e => setConfig({...config, ngayKy: e.target.value})}
                />
              </div>
              <div className="input-group" style={{ gridColumn: '1 / -1', marginBottom: 0 }}>
                <label>Giáo viên chủ nhiệm</label>
                <input 
                  value={config.gvcn} 
                  onChange={e => setConfig({...config, gvcn: e.target.value})}
                />
              </div>
              <div className="input-group" style={{ gridColumn: '1 / -1', marginBottom: 0 }}>
                <label>Ảnh chữ ký GVCN (Tùy chọn)</label>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleSignatureUpload}
                  style={{ background: 'white', padding: '0.4rem', border: '1px solid var(--border)', borderRadius: '8px' }}
                />
              </div>
              {activeTab === 'invitation' && (
                <>
                  <div className="input-group" style={{ gridColumn: '1 / -1', marginBottom: 0 }}>
                    <label>Thời gian họp</label>
                    <input 
                      value={config.thoiGianHop} 
                      onChange={e => setConfig({...config, thoiGianHop: e.target.value})}
                    />
                  </div>
                  <div className="input-group" style={{ marginBottom: 0 }}>
                    <label>Phòng họp</label>
                    <input 
                      value={config.phongHop} 
                      onChange={e => setConfig({...config, phongHop: e.target.value})}
                    />
                  </div>
                  <div className="input-group" style={{ gridColumn: '1 / -1', marginBottom: 0 }}>
                    <label>Lý do họp</label>
                    <input 
                      value={config.lyDoHop} 
                      onChange={e => setConfig({...config, lyDoHop: e.target.value})}
                    />
                  </div>
                </>
              )}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card"
            style={{ borderStyle: 'dashed', textAlign: 'center' }}
          >
            <input 
              type="file" 
              accept=".xlsx, .xls" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              style={{ display: 'none' }}
            />
            <div 
              onClick={() => fileInputRef.current?.click()}
              style={{ cursor: 'pointer', padding: '2rem 1rem' }}
            >
              <div style={{ width: '64px', height: '64px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                <Upload size={32} color="#3b82f6" />
              </div>
              <h3 style={{ marginBottom: '0.5rem' }}>Tải lên file Excel</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Kéo thả hoặc click để chọn file .xlsx</p>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Student List & Preview */}
        {students.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card"
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Users size={20} color="#8b5cf6" />
                <h2 style={{ fontSize: '1.2rem' }}>Danh sách học sinh ({students.length})</h2>
              </div>
              <button className="btn-primary" onClick={handleExportAll} disabled={loading}>
                {loading ? 'Đang xử lý...' : <><Download size={18} /> Xuất tất cả</>}
              </button>
            </div>

            <div style={{ maxHeight: '600px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingRight: '0.5rem' }}>
              {students.map((student) => (
                <div 
                  key={student.maHocSinh}
                  onClick={() => setSelectedStudent(student)}
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    padding: '1rem',
                    background: selectedStudent?.maHocSinh === student.maHocSinh ? 'rgba(59, 130, 246, 0.1)' : 'rgba(255,255,255,0.02)',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    border: '1px solid',
                    borderColor: selectedStudent?.maHocSinh === student.maHocSinh ? 'var(--primary)' : 'transparent',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '32px', height: '32px', background: 'var(--secondary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold' }}>
                      {student.stt}
                    </div>
                    <div>
                      <div style={{ fontWeight: '600' }}>{student.hoTen}</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{student.maHocSinh}</div>
                    </div>
                  </div>
                  <ChevronRight size={18} color="#64748b" />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {selectedStudent && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ 
              position: 'fixed', 
              top: 0, left: 0, right: 0, bottom: 0, 
              background: 'rgba(0,0,0,0.8)', 
              zIndex: 100,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem'
            }}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              style={{ 
                background: 'var(--background)',
                borderRadius: '24px',
                width: '100%',
                maxWidth: '900px',
                maxHeight: '90vh',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative'
              }}
            >
              <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.5rem' }}>Xem trước {activeTab === 'report' ? 'Phiếu Điểm' : 'Giấy Mời'}</h3>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button 
                    className="btn-primary" 
                    onClick={() => exportToPDF(
                      activeTab === 'report' ? `report-card-${selectedStudent.maHocSinh}` : `invitation-card-${selectedStudent.maHocSinh}`, 
                      activeTab === 'report' ? `PhieuDiem_${selectedStudent.hoTen.replace(/\s+/g, '_')}` : `GiayMoi_${selectedStudent.hoTen.replace(/\s+/g, '_')}`,
                      activeTab === 'report' ? 'p' : 'l',
                      activeTab === 'report' ? 'a4' : 'a5'
                    )}
                  >
                    <Download size={18} /> Tải PDF
                  </button>
                  <button 
                    onClick={() => setSelectedStudent(null)}
                    style={{ background: 'var(--secondary)', color: 'white', padding: '0.5rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>
              
              <div style={{ overflowY: 'auto', padding: '2rem', background: '#f1f5f9', display: 'flex', justifyContent: 'center' }}>
                {activeTab === 'report' 
                  ? <ReportCard student={selectedStudent} config={config} />
                  : <InvitationCard student={selectedStudent} config={config} />
                }
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden container for PDF export all */}
      <div style={{ position: 'absolute', top: '-9999px', left: '-9999px' }}>
        {students.map(student => (
          <div key={`hidden-${student.maHocSinh}`}>
            {activeTab === 'report' ? (
              <ReportCard 
                id={`report-card-hidden-${student.maHocSinh}`} 
                student={student} 
                config={config} 
              />
            ) : (
              <InvitationCard 
                id={`invitation-card-hidden-${student.maHocSinh}`} 
                student={student} 
                config={config} 
              />
            )}
          </div>
        ))}
      </div>

      <style jsx>{`
        .header-section {
          animation: fadeIn 0.8s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  );
}
