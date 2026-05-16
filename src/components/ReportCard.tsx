import React from 'react';
import { StudentData, SUBJECT_NAMES } from '@/lib/excel';

interface ReportCardProps {
  student: StudentData;
  config: {
    coQuanChuQuan: string;
    truong: string;
    namHoc: string;
    lop: string;
    diaPhuong: string;
    ngayKy: string;
    gvcn: string;
    signatureImg?: string | null;
  };
  id?: string;
}

const ReportCard: React.FC<ReportCardProps> = ({ student, config, id }) => {
  return (
    <div className="report-card-container" id={id || `report-card-${student.maHocSinh}`}>
      <style jsx>{`
        .report-card-container {
          width: 210mm;
          min-height: 297mm;
          padding: 20mm;
          background: white;
          color: black;
          font-family: "Times New Roman", Times, serif;
          margin: 0 auto;
          box-sizing: border-box;
        }
        .header {
          display: flex;
          justify-content: space-between;
          text-align: center;
          margin-bottom: 30px;
        }
        .header-left, .header-right {
          width: 50%;
        }
        .header-left p, .header-right p {
          margin: 0;
          font-weight: bold;
          font-size: 14px;
          text-transform: uppercase;
        }
        .header-left p:first-child {
          font-weight: normal;
        }
        .header-right p {
          white-space: nowrap;
        }
        .header-right p:last-child {
          text-transform: none;
        }
        .line {
          width: 60px;
          height: 1px;
          background: black;
          margin: 5px auto;
        }
        .title {
          text-align: center;
          margin: 40px 0 20px;
        }
        .title h2 {
          margin: 0;
          font-size: 18px;
          text-transform: uppercase;
        }
        .student-info {
          text-align: center;
          margin-bottom: 25px;
        }
        .student-info p {
          margin: 5px 0;
          font-size: 16px;
        }
        .student-info .name {
          font-size: 18px;
          font-weight: bold;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 20px;
        }
        th, td {
          border: 1px solid black;
          padding: 8px;
          text-align: center;
          font-size: 16px;
        }
        th {
          font-weight: bold;
          text-transform: uppercase;
        }
        .subject-name {
          text-align: left;
        }
        .summary-row {
          font-weight: bold;
        }
        .footer {
          margin-top: 30px;
          font-size: 14px;
        }
        .danh-hieu {
          margin-bottom: 20px;
        }
        .signature-block {
          float: right;
          text-align: center;
          width: 50%;
        }
        .signature-block .date {
          font-style: italic;
          margin-bottom: 5px;
        }
        .signature-block .role {
          font-weight: bold;
          margin-bottom: 60px;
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

      <div className="header">
        <div className="header-left">
          <p>{config.coQuanChuQuan}</p>
          <p style={{ fontWeight: 'bold' }}>{config.truong}</p>
          <div className="line"></div>
        </div>
        <div className="header-right">
          <p>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p>
          <p><span style={{ borderBottom: '1px solid black', paddingBottom: '3px', display: 'inline-block' }}>Độc lập - Tự do - Hạnh phúc</span></p>
        </div>
      </div>

      <div className="title">
        <h2>PHIẾU KẾT QUẢ HỌC TẬP VÀ RÈN LUYỆN NĂM HỌC {config.namHoc}</h2>
      </div>

      <div className="student-info">
        <p>Họ và tên học sinh: <span className="name">{student.hoTen}</span></p>
        <p>Lớp: <strong>{config.lop}</strong></p>
      </div>

      <table>
        <thead>
          <tr>
            <th style={{ width: '10%' }}>TT</th>
            <th style={{ width: '45%' }}>Môn học</th>
            <th style={{ width: '15%' }}>TBM HK1</th>
            <th style={{ width: '15%' }}>TBN HK2</th>
            <th style={{ width: '15%' }}>TBM CẢ NĂM</th>
          </tr>
        </thead>
        <tbody>
          {SUBJECT_NAMES.map((name, index) => (
            <tr key={name}>
              <td>{index + 1}</td>
              <td className="subject-name">{name}</td>
              <td>{student.grades[name]?.hk1}</td>
              <td>{student.grades[name]?.hk2}</td>
              <td>{student.grades[name]?.caNam}</td>
            </tr>
          ))}
          <tr className="summary-row">
            <td></td>
            <td className="subject-name">Học tập</td>
            <td>{student.hocTap.hk1}</td>
            <td>{student.hocTap.hk2}</td>
            <td>{student.hocTap.caNam}</td>
          </tr>
          <tr className="summary-row">
            <td></td>
            <td className="subject-name">Rèn luyện</td>
            <td>{student.renLuyen.hk1}</td>
            <td>{student.renLuyen.hk2}</td>
            <td>{student.renLuyen.caNam}</td>
          </tr>
        </tbody>
      </table>

      <div className="footer">
        <div className="danh-hieu">
          Danh hiệu: {student.danhHieu}
        </div>
        
        <div className="clearfix">
          <div className="signature-block">
            <div className="date">{config.diaPhuong}, ngày {config.ngayKy}</div>
            <div className="role">GVCN</div>
            {config.signatureImg ? (
              <img src={config.signatureImg} alt="Chữ ký" style={{ height: '50px', objectFit: 'contain', margin: '5px 0' }} />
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

export default ReportCard;
