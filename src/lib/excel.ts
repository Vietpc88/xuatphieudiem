import * as XLSX from 'xlsx';

export interface Grade {
  hk1: string | number;
  hk2: string | number;
  caNam: string | number;
}

export interface StudentData {
  stt: number;
  maHocSinh: string;
  hoTen: string;
  grades: {
    [key: string]: Grade;
  };
  hocTap: Grade;
  renLuyen: Grade;
  ngayNghi: Grade;
  danhHieu: string;
}

export const SUBJECT_NAMES = [
  "Toán học",
  "Lịch sử và Địa lý",
  "Khoa học tự nhiên",
  "Tin học",
  "Ngữ văn",
  "Tiếng Anh",
  "GDCD",
  "Công nghệ",
  "Giáo dục thể chất",
  "Nghệ thuật",
  "Nội dung giáo dục của địa phương",
  "Hoạt động trải nghiệm, hướng nghiệp"
];

export function parseExcel(buffer: ArrayBuffer): StudentData[] {
  const workbook = XLSX.read(buffer, { type: 'array' });
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  
  const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as any[][];
  
  // Find the header row by searching for "Họ và tên" or "Mã học sinh"
  let headerRowIdx = -1;
  for (let i = 0; i < Math.min(data.length, 20); i++) {
    const row = data[i];
    if (row && row.some(cell => String(cell).includes("Họ và tên") || String(cell).includes("Mã học sinh"))) {
      headerRowIdx = i;
      break;
    }
  }

  if (headerRowIdx === -1) {
    throw new Error("Không tìm thấy hàng tiêu đề trong file Excel. Vui lòng đảm bảo file có cột 'Họ và tên' hoặc 'Mã học sinh'.");
  }

  // Find column indexes
  const headerRow = data[headerRowIdx];
  const subHeaderRow = data[headerRowIdx + 1] || [];
  
  const getColIdx = (name: string) => headerRow.findIndex(cell => String(cell).includes(name));
  
  const sttIdx = getColIdx("STT");
  const maIdx = getColIdx("Mã học sinh");
  const hoTenIdx = getColIdx("Họ và tên");
  
  const students: StudentData[] = [];

  // Start data from headerRowIdx + 2 (skipping header and sub-header)
  for (let i = headerRowIdx + 2; i < data.length; i++) {
    const row = data[i];
    if (!row || row.length < 3) continue;
    
    // Check if it's a valid row (has STT or Name)
    if (isNaN(Number(row[sttIdx])) && !row[hoTenIdx]) continue;

    const student: StudentData = {
      stt: Number(row[sttIdx]) || 0,
      maHocSinh: String(row[maIdx] || ''),
      hoTen: String(row[hoTenIdx] || '') + ' ' + String(row[hoTenIdx + 1] || ''),
      grades: {},
      hocTap: { hk1: '', hk2: '', caNam: '' },
      renLuyen: { hk1: '', hk2: '', caNam: '' },
      ngayNghi: { hk1: '', hk2: '', caNam: '' },
      danhHieu: ''
    };

    // Subjects - assuming they follow the standard order after "Họ và tên" + "Tên"
    // Usually starting from column 4 or 5
    let currentIdx = hoTenIdx + 2; // Skip "Họ và tên" and "Tên"
    
    SUBJECT_NAMES.forEach(subject => {
      student.grades[subject] = {
        hk1: row[currentIdx] || '',
        hk2: row[currentIdx + 1] || '',
        caNam: row[currentIdx + 2] || ''
      };
      currentIdx += 3;
    });

    // Final results
    student.hocTap = {
      hk1: row[currentIdx] || '',
      hk2: row[currentIdx + 1] || '',
      caNam: row[currentIdx + 2] || ''
    };
    currentIdx += 3;

    student.renLuyen = {
      hk1: row[currentIdx] || '',
      hk2: row[currentIdx + 1] || '',
      caNam: row[currentIdx + 2] || ''
    };
    currentIdx += 3;

    student.ngayNghi = {
      hk1: row[currentIdx] || '',
      hk2: row[currentIdx + 1] || '',
      caNam: row[currentIdx + 2] || ''
    };
    currentIdx += 3;

    student.danhHieu = row[currentIdx] || '';

    students.push(student);
  }

  return students;
}

