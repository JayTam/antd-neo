import {
  FileExcelTwoTone,
  FileImageTwoTone,
  FilePdfTwoTone,
  FilePptTwoTone,
  FileTwoTone,
  FileWordTwoTone,
  FileZipTwoTone,
  VideoCameraTwoTone,
} from '@ant-design/icons';
import type { UploadFile } from 'antd';
import {
  FILE_DOC,
  FILE_EXCEL,
  FILE_GIF,
  FILE_PDF,
  FILE_PICTURE,
  FILE_PPT,
  FILE_SVG,
  FILE_VIDEO,
  FILE_ZIP,
} from '../contants';

export const iconRender = ({ file }: { file: UploadFile }) => {
  const fileName = file.name;
  const fileExtension = fileName?.substring(fileName.lastIndexOf('.') + 1).toLowerCase();
  if (FILE_VIDEO.includes(fileExtension)) return <VideoCameraTwoTone />;
  if (
    FILE_GIF.includes(fileExtension) ||
    FILE_PICTURE.includes(fileExtension) ||
    FILE_SVG.includes(fileExtension)
  ) {
    return <FileImageTwoTone />;
  }
  if (FILE_PPT.includes(fileExtension)) return <FilePptTwoTone />;
  if (FILE_EXCEL.includes(fileExtension)) return <FileExcelTwoTone />;
  if (FILE_ZIP.includes(fileExtension)) return <FileZipTwoTone />;
  if (FILE_DOC.includes(fileExtension)) return <FileWordTwoTone />;
  if (FILE_PDF.includes(fileExtension)) return <FilePdfTwoTone />;
  return <FileTwoTone />;
};
