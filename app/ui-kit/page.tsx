import { ArticleGrid } from "@/components/articles";
import { Icon, iconNames } from "@/components/icon";
import { SiteShell } from "@/components/site-shell";
import { articles } from "@/lib/articles";
import "../inspiration.css";

export const metadata = {
  title: "UI Kit",
  description: "ALOHA 旅館訂房網站的色票、字型、圖示與共用元件。",
};

const colors = [
  {
    name: "brand",
    value: "#6C51E2",
    use: "主要按鈕、連結與標誌",
    classes: "bg-brand text-white",
  },
  {
    name: "brand-dark",
    value: "#5639C4",
    use: "按鈕滑過時、焦點框與文字選取",
    classes: "bg-brand-dark text-white",
  },
  {
    name: "lavender",
    value: "#F1F0F8",
    use: "搜尋列、訂閱區底色與分隔線",
    classes: "bg-lavender",
  },
  {
    name: "field",
    value: "#000000 38%",
    use: "輸入欄位的框線",
    classes: "bg-field",
  },
  {
    name: "ink",
    value: "#000000 87%",
    use: "標題與主要文字",
    classes: "bg-ink text-white",
  },
  {
    name: "text",
    value: "#000000 60%",
    use: "說明文字與欄位名稱",
    classes: "bg-text text-white",
  },
  {
    name: "subtle",
    value: "#707070",
    use: "原價與圖片說明",
    classes: "bg-subtle text-white",
  },
  {
    name: "night",
    value: "#121212",
    use: "頁首文字與橫幅底色",
    classes: "bg-night text-white",
  },
];

const typeScale = [
  {
    sample: "Top Choices",
    use: "Raleway・橫幅標題・48 / 64 px",
    classes: "font-display text-5xl font-extrabold",
  },
  {
    sample: "Top Choices",
    use: "Raleway・區塊標題・32 / 48 px",
    classes: "font-display text-title font-bold",
  },
  {
    sample: "Top Choices",
    use: "Raleway・手機區塊標題・24 / 36 px",
    classes: "font-display text-2xl font-bold",
  },
  {
    sample: "Top Choices",
    use: "Raleway・小標題・20 / 30 px",
    classes: "font-display text-xl font-bold",
  },
  {
    sample: "Reserve now, pay at stay",
    use: "Open Sans・內文與按鈕・16 / 24 px",
    classes: "text-base",
  },
  {
    sample: "Reserve now, pay at stay",
    use: "Open Sans・次要文字與小按鈕・14 / 21 px",
    classes: "text-sm",
  },
  {
    sample: "Reserve now, pay at stay",
    use: "Open Sans・註解・12 / 18 px",
    classes: "text-xs",
  },
  {
    sample: "Sign up",
    use: "Roboto・頁首導覽・16 / 19 px",
    classes: "font-nav leading-[19px]",
  },
];

const buttons = [
  { label: "Search", use: "主要按鈕", classes: "button" },
  { label: "Homepage", use: "次要按鈕", classes: "button button-outline" },
  { label: "Select", use: "小按鈕", classes: "button button-small" },
  {
    label: "See more",
    use: "次要小按鈕",
    classes: "button button-outline button-small",
  },
  { label: "Reserve", use: "停用", classes: "button", disabled: true },
];

const resources = [
  {
    name: "Material Icons",
    use: "圖示",
    href: "https://fonts.google.com/icons",
  },
  {
    name: "Raleway",
    use: "標題字型",
    href: "https://fonts.google.com/specimen/Raleway",
  },
  {
    name: "Open Sans",
    use: "內文字型",
    href: "https://fonts.google.com/specimen/Open+Sans",
  },
  {
    name: "Unsplash",
    use: "照片",
    href: "https://unsplash.com/collections/10473290/booking",
  },
];

const sectionTitle = "mb-5 text-2xl md:text-title";
const groupTitle = "mb-4 text-xl";
const rows = "divide-y divide-lavender border-y border-lavender";
const row = "flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3";

export default function UiKitPage() {
  return (
    <SiteShell>
      <div lang="zh-Hant">
        <header className="inspiration-hero">
          <div className="site-container">
            <h1 lang="en">UI Kit</h1>
            <p>這個網站使用的色票、字型、圖示與共用元件。</p>
          </div>
        </header>
        <div className="site-container inspiration-list space-y-12 lg:space-y-16">
          <section aria-labelledby="colors-title">
            <h2 className={sectionTitle} id="colors-title">
              色票
            </h2>
            <ul className="grid grid-cols-2 gap-2 md:gap-6 lg:grid-cols-4 lg:gap-[30px]">
              {colors.map(({ name, value, use, classes }) => (
                <li key={name} className={"rounded-lg p-4 " + classes}>
                  <strong lang="en">{name}</strong>
                  <p>{value}</p>
                  <p className="mt-6 text-sm">{use}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="type-title">
            <h2 className={sectionTitle} id="type-title">
              字型
            </h2>
            <ul className={rows}>
              {typeScale.map(({ sample, use, classes }) => (
                <li
                  key={use}
                  className={row + " max-md:flex-col max-md:items-start"}
                >
                  <span className={classes} lang="en">
                    {sample}
                  </span>
                  <span className="text-sm text-text">{use}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="icons-title">
            <h2 className={sectionTitle} id="icons-title">
              標誌與圖示
            </h2>
            <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <img
                src="/img/logo-aloha.svg"
                alt="ALOHA"
                width="96"
                height="24"
              />
              <span className="text-sm text-text">標誌・96 × 24 px</span>
            </div>
            <ul
              className="grid grid-cols-[repeat(auto-fill,minmax(80px,1fr))] gap-y-6 text-center text-xs text-text"
              lang="en"
            >
              {iconNames.map((name) => (
                <li key={name} className="grid justify-items-center gap-2">
                  <span className="text-black">
                    <Icon name={name} />
                  </span>
                  {name}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="components-title">
            <h2 className={sectionTitle} id="components-title">
              元件
            </h2>
            <div className="grid gap-12 md:grid-cols-2 md:gap-6 lg:gap-[30px]">
              <div>
                <h3 className={groupTitle}>按鈕</h3>
                <ul className={rows}>
                  {buttons.map(({ label, use, classes, disabled }) => (
                    <li key={use} className={row}>
                      <button
                        className={classes}
                        type="button"
                        disabled={disabled}
                        lang="en"
                      >
                        {label}
                      </button>
                      <span className="text-sm text-text">{use}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className={groupTitle}>表單欄位</h3>
                {/* Outside a dialog this method checks the fields but sends nothing */}
                <form method="dialog">
                  <label className="field">
                    姓名（一般）
                    <input
                      type="text"
                      defaultValue="David Lin"
                      autoComplete="off"
                    />
                  </label>
                  <label className="field">
                    信箱（格式錯誤）
                    <input
                      type="email"
                      defaultValue="david0520"
                      autoComplete="off"
                      aria-describedby="field-note"
                      required
                    />
                  </label>
                  <p className="mb-4 text-sm text-text" id="field-note">
                    錯誤訊息由瀏覽器顯示，按「檢查欄位」就會出現。
                  </p>
                  <label className="mb-6 flex w-fit cursor-pointer items-center gap-0.5 text-text">
                    <input type="checkbox" defaultChecked /> 核取方塊
                  </label>
                  <button className="button button-outline" type="submit">
                    檢查欄位
                  </button>
                </form>
              </div>
            </div>
            <h3 className={groupTitle + " mt-12"}>文章卡片</h3>
            <div lang="en">
              <ArticleGrid articles={articles} headingLevel={3} />
            </div>
          </section>

          <section aria-labelledby="resources-title">
            <h2 className={sectionTitle} id="resources-title">
              設計資源
            </h2>
            <ul className={rows}>
              {resources.map(({ name, use, href }) => (
                <li key={href} className={row}>
                  <a
                    className="text-brand hover:underline"
                    href={href}
                    lang="en"
                  >
                    {name}
                  </a>
                  <span className="text-sm text-text">{use}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </SiteShell>
  );
}
