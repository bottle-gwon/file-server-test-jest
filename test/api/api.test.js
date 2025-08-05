const { getApi } = require('../../src/api/api')

it('getAPi 테스트', async () => {
    const res = await getApi();
    console.log(res); 
    const text = await res.text()
    expect(res.status).toBe(200);
    expect(text).toBe('파일 업로드 서버')
})