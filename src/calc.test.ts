import { add, subtract, multiply, divide, clamp } from "./calc";

describe("add", () => {
  it("2つの数を足す", () => {
    expect(add(1, 2)).toBe(4); // CI 確認用にわざと失敗させる（本当は 3）
  });

  it("負数・0を扱える", () => {
    expect(add(-1, -2)).toBe(-3);
    expect(add(5, 0)).toBe(5);
  });
});

describe("subtract", () => {
  it("2つの数を引く", () => {
    expect(subtract(5, 3)).toBe(2);
  });

  it("結果が負になる", () => {
    expect(subtract(3, 5)).toBe(-2);
  });
});

describe("multiply", () => {
  it("2つの数を掛ける", () => {
    expect(multiply(3, 4)).toBe(12);
  });

  it("0を掛けると0になる", () => {
    expect(multiply(5, 0)).toBe(0);
  });

  it("負数を掛ける", () => {
    expect(multiply(-2, 3)).toBe(-6);
    expect(multiply(-2, -3)).toBe(6);
  });
});

describe("divide", () => {
  it("2つの数を割る", () => {
    expect(divide(10, 2)).toBe(5);
  });

  it("小数の結果を返す", () => {
    expect(divide(1, 4)).toBe(0.25);
  });

  it("0で割るとエラーを投げる", () => {
    expect(() => divide(1, 0)).toThrow("Division by zero");
  });

  it("0を割ると0になる", () => {
    expect(divide(0, 5)).toBe(0);
  });
});

describe("clamp", () => {
  it("範囲内の値はそのまま返す", () => {
    expect(clamp(5, 0, 10)).toBe(5);
  });

  it("最小値未満なら最小値を返す", () => {
    expect(clamp(-1, 0, 10)).toBe(0);
  });

  it("最大値超過なら最大値を返す", () => {
    expect(clamp(11, 0, 10)).toBe(10);
  });

  it("境界値はそのまま返す", () => {
    expect(clamp(0, 0, 10)).toBe(0);
    expect(clamp(10, 0, 10)).toBe(10);
  });

  it("min === max の場合その値を返す", () => {
    expect(clamp(3, 5, 5)).toBe(5);
  });

  it("min が max より大きいとエラーを投げる", () => {
    expect(() => clamp(5, 10, 0)).toThrow(
      "min must be less than or equal to max"
    );
  });
});
