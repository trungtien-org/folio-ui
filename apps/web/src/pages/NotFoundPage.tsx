import { buttonVariants, Editorial404 } from "@trungtien-org/folio-ui";
import { hrefForPath, isModifiedClick } from "../lib/router";
import { SHOWCASE_ITEMS } from "../showcase";
import type { Locale } from "../i18n/translations";

export function NotFoundPage({
  locale,
  attemptedPath,
  onNavigatePath,
}: {
  locale: Locale;
  attemptedPath: string;
  onNavigatePath: (path: string) => void;
}) {
  const isVi = locale === "vi";

  const go = (target: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isModifiedClick(e)) return;
    e.preventDefault();
    onNavigatePath(target);
  };

  return (
    <div className="py-6 space-y-6">
      <Editorial404
        folioCode={isVi ? "TỜ LƯU 404 · THẤT LẠC BẢN IN" : "FOLIO NO. 404 · MISSING LEAF"}
        headline={isVi ? "Trang ấn phẩm bị thất lạc khỏi kho lưu trữ" : "Proof Sheet Missing From the Archive"}
        message={
          isVi
            ? `Đường dẫn "${attemptedPath}" không tồn tại trong Folio UI. Bạn có thể quay về Trang chủ hoặc duyệt danh mục ${SHOWCASE_ITEMS.length} mục registry.`
            : `The path "${attemptedPath}" does not exist in Folio UI. Return to the home page or browse all ${SHOWCASE_ITEMS.length} registry items.`
        }
        clues={
          isVi
            ? [
                "Đã kiểm tra Ngăn Đóng Sách B-12: chỉ thấy vài tờ in thử Risograph rời.",
                "Đã kiểm tra Tủ Vi Phim #04: tờ 404 đã bị xé trước khi đóng gáy.",
                `Đã kiểm tra Sổ Thủ Thư: hãy quay về Trang chủ hoặc danh mục ${SHOWCASE_ITEMS.length} mục registry.`,
              ]
            : undefined
        }
        stampLabel={isVi ? "Đóng dấu phiếu đính chính" : "Stamp Errata Slip"}
        stampedLabel={isVi ? "ĐÃ GHI PHIẾU ĐÍNH CHÍNH · BÁO KHO LƯU" : "ERRATA FILED · ARCHIVE DESK NOTIFIED"}
        flipLabel={isVi ? "Lật ngăn lưu trữ ↻" : "Flip Archive Drawer ↻"}
        returnLabel={isVi ? "Về Trang Nhất →" : "Return to Front Page →"}
        onReturnHome={() => onNavigatePath("/")}
      />

      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href={hrefForPath("/components")}
          onClick={go("/components")}
          className={`${buttonVariants({ variant: "outline", size: "sm" })} no-underline`}
        >
          {isVi ? `Duyệt ${SHOWCASE_ITEMS.length} mục Registry` : `Browse ${SHOWCASE_ITEMS.length} Registry Items`}
        </a>
        <a
          href={hrefForPath("/docs")}
          onClick={go("/docs")}
          className={`${buttonVariants({ variant: "outline", size: "sm" })} no-underline`}
        >
          {isVi ? "Mở Tài Liệu" : "Read Documentation"}
        </a>
        <a
          href={hrefForPath("/releases")}
          onClick={go("/releases")}
          className={`${buttonVariants({ variant: "outline", size: "sm" })} no-underline`}
        >
          {isVi ? "Xem Phát Hành v2.4" : "View v2.4 Releases"}
        </a>
      </div>
    </div>
  );
}
