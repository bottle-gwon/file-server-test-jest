const { add, multiply } = require("../../src/math/math");

describe("math 함수를 테스트하겠습니다", () => {
  it("add는 두 수를 더한다 첫번째", () => {
    expect(add(2, 3)).toBe(5);
  });
  it("add는 두 수를 더한다 두번째", () => {
    expect(add(3, 10)).toBe(13);
  });
  it('multi 테스트 첫번째', () =>{
    expect(multiply(2,6)).toBe(12)
  });
});


