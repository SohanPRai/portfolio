const fs = require('fs')
const path = require('path')

const source = 'C:/Users/Sohan P Rai/.gemini/antigravity/brain/3f90f3f8-afac-4628-8be3-37ece6bca159/sohan_anime_1783005942045.png'
const target = path.join(__dirname, '../public/images/sohan_anime.png')

try {
  // Ensure destination directory exists
  const destDir = path.dirname(target)
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true })
  }
  
  fs.copyFileSync(source, target)
  console.log('Image copied successfully!')
} catch (err) {
  console.error('Error copying image:', err)
  process.exit(1)
}
