import React from 'react';
import { StudentData } from '@/lib/excel';

interface InvitationCardProps {
  student: StudentData;
  config: {
    coQuanChuQuan: string;
    truong: string;
    namHoc: string;
    lop: string;
    diaPhuong: string;
    ngayKy: string;
    gvcn: string;
    thoiGianHop: string;
    phongHop: string;
    lyDoHop: string;
    signatureImg?: string | null;
  };
  id?: string;
}

const InvitationCard: React.FC<InvitationCardProps> = ({ student, config, id }) => {
  return (
    <div className="invitation-card-container" id={id || `invitation-card-${student.maHocSinh}`}>
      <style jsx>{`
        .invitation-card-container {
          width: 210mm;
          height: 148.5mm; /* A5 Landscape */
          padding: 12mm;
          background: white;
          color: black;
          font-family: "Times New Roman", Times, serif;
          margin: 0 auto;
          box-sizing: border-box;
          position: relative;
        }
        .frame {
          border: 4px double #1a365d;
          padding: 8mm;
          height: 100%;
          position: relative;
          box-sizing: border-box;
        }
        .corner {
          position: absolute;
          width: 20px;
          height: 20px;
          border: 2px solid #1a365d;
        }
        .corner-tl { top: 4px; left: 4px; border-right: none; border-bottom: none; }
        .corner-tr { top: 4px; right: 4px; border-left: none; border-bottom: none; }
        .corner-bl { bottom: 4px; left: 4px; border-right: none; border-top: none; }
        .corner-br { bottom: 4px; right: 4px; border-left: none; border-top: none; }
        
        .header {
          display: flex;
          justify-content: space-between;
          text-align: center;
          margin-bottom: 20px;
        }
        .header-left {
          width: 45%;
        }
        .header-right {
          width: 55%;
        }
        .header-left p, .header-right p {
          margin: 0;
          font-size: 14px;
        }
        .header-left p:first-child {
          text-transform: uppercase;
        }
        .header-left p:last-child {
          font-weight: bold;
          text-transform: uppercase;
        }
        .header-right p:first-child {
          font-weight: bold;
          text-transform: uppercase;
        }
        .date-text {
          font-style: italic;
          margin-top: 5px !important;
        }
        .title {
          text-align: center;
          margin: 15px 0 20px;
        }
        .title h1 {
          margin: 0;
          font-size: 24px;
          text-transform: uppercase;
          font-weight: bold;
          letter-spacing: 1px;
        }
        .content {
          font-size: 16px;
          line-height: 1.6;
          padding-left: 20px;
        }
        .content p {
          margin: 5px 0;
        }
        .student-name {
          font-style: italic;
          font-weight: bold;
          font-size: 18px;
        }
        .footer {
          margin-top: 20px;
        }
        .signature-block {
          float: right;
          text-align: center;
          width: 40%;
        }
        .signature-block .role {
          font-weight: bold;
        }
        .signature-block .name {
          font-weight: bold;
        }
        .clearfix::after {
          content: "";
          clear: both;
          display: table;
        }
      `}</style>

      <div className="frame">
        <div className="corner corner-tl"></div>
        <div className="corner corner-tr"></div>
        <div className="corner corner-bl"></div>
        <div className="corner corner-br"></div>

        <div className="header">
          <div className="header-left">
            <p>{config.coQuanChuQuan}</p>
            <p style={{ fontWeight: 'bold' }}>{config.truong}</p>
            <div style={{ borderBottom: '1px solid black', width: '40%', margin: '2px auto 0' }}></div>
          </div>
          <div className="header-right">
            <p>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p>
            <p><span style={{ borderBottom: '1px solid black', paddingBottom: '2px', display: 'inline-block', fontWeight: 'bold' }}>Độc lập - Tự do - Hạnh phúc</span></p>
            <p className="date-text">{config.diaPhuong}, ngày {config.ngayKy}</p>
          </div>
        </div>

        <div className="title">
          <h1>GIẤY MỜI</h1>
        </div>

        <div className="content">
          <p>Trân trọng kính mời CMHS em: <span className="student-name">{student.hoTen}</span></p>
          <p>Đúng: <strong>{config.thoiGianHop}</strong></p>
          <p>Đến tại {config.truong} <strong>({config.phongHop} - Lớp {config.lop})</strong></p>
          <p>{config.lyDoHop}</p>
          <p>Rất mong cha mẹ học sinh có mặt đúng ngày giờ quy định để cuộc họp đạt kết quả.</p>
        </div>

        <div className="footer clearfix">
          <div className="signature-block">
            <div className="role">GVCN</div>
            {config.signatureImg ? (
              <img src={config.signatureImg} alt="Chữ ký" style={{ height: '60px', objectFit: 'contain', margin: '10px 0' }} />
            ) : (
              <div style={{ height: '60px' }}></div>
            )}
            <div className="name">{config.gvcn}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvitationCard;
