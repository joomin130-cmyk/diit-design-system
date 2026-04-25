/**
 * 조건부 className 조립 헬퍼. clsx-lite 버전.
 *
 * @example
 *   const cls = cx("dds-btn", `dds-btn--${variant}`, disabled && "dds-btn--disabled", className);
 *
 * 허용되는 인자 타입:
 *   - string: 그대로 포함
 *   - false / null / undefined / 0 / "": 무시
 *   - 기타 truthy 값: String으로 강제 변환 후 포함
 */
export type ClassValue = string | number | null | undefined | false;

export function cx(...classes: ClassValue[]): string {
  let result = "";
  for (const c of classes) {
    if (!c) continue;
    result = result ? `${result} ${c}` : String(c);
  }
  return result;
}
