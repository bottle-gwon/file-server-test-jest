// https://github.com/bredcode/typescript-example/blob/main/toy-project/backend/file-server/README.md
const express = require('express')
const multer = require('multer')
const path = require('path')

const app = express()
const port = 3000

const storage = multer.diskStorage({
    destination: './uploads/', //어디에 저장?
    filename: function(req, file, cb) {     //lastindexof가 있구나
        cb(null, file.originalname + '-' + Date.now() + '.'+file.originalname.split('.')[file.originalname.split('.').length-1]); //path 없이는 확장자를 어떻게 붙이지?
    }
})

const upload = multer({ storage: storage });


//파일 업로드 라우트
app.post('/upload', upload.any(), (req,res)=> {
    res.send('파일 업로드 성공')
})

app.get('/', (req, res) => {
    res.send('파일 업로드 서버');

    
})


const fs = require("fs");
app.get("/download/:filename", (req, res) => {
  const fileName = req.params.filename;
  const filePath = path.join(__dirname, "uploads", fileName);

  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      return res.status(404).send("파일을 찾을 수 없습니다.");
    }
    res.download(filePath, fileName, (err) => {
      if (err) {
        console.error(err);
        if (!res.headersSent) {
          res.status(500).send("파일 다운로드 중 오류가 발생했습니다.");
        }
      }
    });
  });
});


app.listen(port, () => {
    console.log(`서버가 http://localhost:${port}에서 실행 중입니다.`)
})

