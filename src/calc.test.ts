import { add, subtract } from "./calc";

// 意図的に一部の関数のテストのみ用意しています（multiply / divide / clamp は未テスト）
describe("add", () => {
  it("2つの数を足す", () => {
    expect(add(1, 2)).toBe(3);
  });
});

describe("subtract", () => {
  it("2つの数を引く", () => {
    expect(subtract(5, 3)).toBe(2);
  });
});
