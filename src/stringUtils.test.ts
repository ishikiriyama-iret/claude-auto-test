import { capitalize, truncate, isPalindrome } from "./stringUtils";

describe("capitalize", () => {
  it("先頭を大文字にする", () => {
    expect(capitalize("hello")).toBe("Hello");
  });

  it("空文字はそのまま返す", () => {
    expect(capitalize("")).toBe("");
  });

  it("すでに大文字・1文字・非英字でも扱える", () => {
    expect(capitalize("Hello")).toBe("Hello");
    expect(capitalize("a")).toBe("A");
    expect(capitalize("1abc")).toBe("1abc");
  });
});

describe("truncate", () => {
  it("maxLength以下ならそのまま返す", () => {
    expect(truncate("hello", 5)).toBe("hello");
    expect(truncate("hi", 10)).toBe("hi");
  });

  it("超える場合は suffix 付きで切り詰める", () => {
    expect(truncate("hello world", 8)).toBe("hello...");
  });

  it("カスタム suffix を使える", () => {
    expect(truncate("hello world", 7, "~")).toBe("hello ~");
  });

  it("maxLength が suffix 長以下なら suffix を切り詰めて返す", () => {
    expect(truncate("hello", 3)).toBe("...");
    expect(truncate("hello", 2)).toBe("..");
    expect(truncate("hello", 0)).toBe("");
  });

  it("maxLength が suffix 長+1 の境界でも切り詰められる", () => {
    expect(truncate("hello", 4)).toBe("h...");
  });

  it("空の suffix を指定できる", () => {
    expect(truncate("hello world", 5, "")).toBe("hello");
  });

  it("空文字は maxLength 0 でも空文字を返す", () => {
    expect(truncate("", 0)).toBe("");
  });

  it("maxLength が負なら例外を投げる", () => {
    expect(() => truncate("hello", -1)).toThrow("maxLength must be non-negative");
  });
});

describe("isPalindrome", () => {
  it("回文を判定できる", () => {
    expect(isPalindrome("level")).toBe(true);
  });

  it("回文でない場合は false", () => {
    expect(isPalindrome("hello")).toBe(false);
  });

  it("大文字小文字・記号・空白を無視する", () => {
    expect(isPalindrome("A man, a plan, a canal: Panama")).toBe(true);
  });

  it("英数字を含まない文字列は true", () => {
    expect(isPalindrome("!?,. ")).toBe(true);
  });

  it("数字を含む回文を判定できる", () => {
    expect(isPalindrome("12321")).toBe(true);
    expect(isPalindrome("12345")).toBe(false);
  });

  it("空文字・1文字は true", () => {
    expect(isPalindrome("")).toBe(true);
    expect(isPalindrome("a")).toBe(true);
  });
});
