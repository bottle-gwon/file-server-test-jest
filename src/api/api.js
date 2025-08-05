async function getApi() {
    const res = await fetch('http://localhost:3000')        //ngrok에서 다운로드 받아서 잘되는지 테스트 해보는것
    return res;
}

module.exports = {getApi};