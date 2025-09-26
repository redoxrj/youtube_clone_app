import multer from 'multer'
import fs from 'fs'

// middlware be like jaatey waqt mujsey milkey jaana pehly (final controller/handler/callback tak)
//middlware most of the cases mein req mein or fields add krdeta hai
// here multer gives access of req.files(yaani files wali field add krdi multer ne khudsey req object ke ander) ,req.body by default express deta h
const storage = multer.diskStorage({  
  destination: function (req, file, cb) {
    const dir ='./Public/Temp'
    if (!fs.existsSync(dir)){
      fs.mkdirSync(dir,{ recursive: true }) // fs module auto create this folder very powerful
    }
    cb(null, dir)
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now()
    cb(null, uniqueSuffix + '-' + file.originalname)
  }
})

const upload = multer({ storage: storage }) // here we can include FileFilter for file type like jpg,png filter anything etc. also ,and limit for file size max

export {upload}