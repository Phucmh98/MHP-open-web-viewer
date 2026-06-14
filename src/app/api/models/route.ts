import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const folder = "xkt";

export async function GET() {
  try {
    const dataPath = path.join(process.cwd(), 'public', folder);
    
    // Kiểm tra xem thư mục có tồn tại không
    if (!fs.existsSync(dataPath)) {
      return NextResponse.json({ error: 'Data directory not found' }, { status: 404 });
    }
    
    // Đọc tất cả file trong thư mục Data
    const files = fs.readdirSync(dataPath);
    
    // Lọc chỉ lấy file .glb, .gltf và .xkt
    const modelFiles = files.filter(file => 
      file.toLowerCase().endsWith('.glb') || 
      file.toLowerCase().endsWith('.gltf') ||
      file.toLowerCase().endsWith('.xkt')
    );
    
    // Tạo danh sách với thông tin file
    const fileList = modelFiles.map((fileName, index) => ({
      id: index + 1,
      name: fileName.replace(/\.(glb|gltf|xkt)$/i, ''),
      fileName: fileName,
      path: `./${folder}/${fileName}`,
      type: fileName.toLowerCase().endsWith('.glb') ? 'glb' : (fileName.toLowerCase().endsWith('.gltf') ? 'gltf' : 'xkt')
    }));
    
    return NextResponse.json({ 
      success: true, 
      count: fileList.length,
      files: fileList 
    });
    
  } catch (error) {
    console.error('Error reading Data directory:', error);
    return NextResponse.json({ 
      error: 'Failed to read model files',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}
