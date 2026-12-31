import { useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  ExternalLink,
  RotateCcw,
  X,
} from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { DiarySubNav } from '../components/DiarySubNav';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/site';
import {
  ALL_TOOL_STYLES,
  GENERAL_TOOL_TABS,
  matchesToolFilter,
  PUBLISHED_TOOL_EXAMPLES,
  TOOL_GUIDES,
  type ToolFilterValue,
} from '../data/toolExamples';
import type { GeneralToolName } from '../types/diary';

const VALID_TOOL_PARAMS = new Set<string>([
  'Notion',
  'Obsidian',
  'Appleメモ',
  'Googleスプレッドシート',
  'その他',
  'quick-tools',
]);

function isSafeHttpUrl(rawUrl: string): boolean {
  return /^https?:\/\//i.test(rawUrl.trim());
}

export function DiaryMethodsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const toolParam = searchParams.get('tool') || '';
  const activeTool: ToolFilterValue = VALID_TOOL_PARAMS.has(toolParam)
    ? (toolParam as ToolFilterValue)
    : 'すべて';

  const selectedStyles = useMemo(() => {
    const raw = searchParams.getAll('style');
    return Array.from(new Set(raw.map((s) => s.trim()).filter(Boolean)));
  }, [searchParams]);

  const updateQuery = (nextTool: ToolFilterValue, nextStyles: string[]) => {
    const params = new URLSearchParams();
    if (nextTool !== 'すべて') {
      params.set('tool', nextTool);
    }
    for (const style of nextStyles) {
      params.append('style', style);
    }
    setSearchParams(params, { replace: true });
  };

  const handleSelectTool = (nextTool: ToolFilterValue) => {
    updateQuery(nextTool, selectedStyles);
  };

  const handleGuideClick = (targetFilter: ToolFilterValue) => {
    const nextTool: ToolFilterValue = activeTool === targetFilter ? 'すべて' : targetFilter;
    updateQuery(nextTool, selectedStyles);
    if (nextTool !== 'すべて') {
      window.setTimeout(() => {
        const el = document.getElementById('methods-list');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    }
  };

  const handleToggleStyle = (style: string) => {
    const exists = selectedStyles.includes(style);
    const nextStyles = exists
      ? selectedStyles.filter((s) => s !== style)
      : [...selectedStyles, style];
    updateQuery(activeTool, nextStyles);
  };

  const handleResetFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = { すべて: PUBLISHED_TOOL_EXAMPLES.length };
    for (const tab of GENERAL_TOOL_TABS) {
      if (tab === 'すべて') continue;
      counts[tab] = PUBLISHED_TOOL_EXAMPLES.filter((item) => item.tool === tab).length;
    }
    return counts;
  }, []);

  const filteredExamples = useMemo(() => {
    return PUBLISHED_TOOL_EXAMPLES.filter((item) => {
      if (!isSafeHttpUrl(item.url)) return false;
      if (!matchesToolFilter(item, activeTool)) return false;
      if (selectedStyles.length > 0) {
        const styleSet = new Set(item.styles);
        for (const req of selectedStyles) {
          if (!styleSet.has(req)) return false;
        }
      }
      return true;
    });
  }, [activeTool, selectedStyles]);

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: '汎用ツールで続ける日記実例（Notion・Obsidian等）',
        url: `${SITE_CONFIG.siteUrl}/diary/methods`,
        description:
          '専用アプリを増やさず、Notion・Obsidian・Appleメモ・Googleスプレッドシートなどの汎用ツールで日記を続ける人の実例記事をまとめたコーナー。',
        inLanguage: 'ja',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: '汎用ツール日記の実例リンク一覧',
        numberOfItems: PUBLISHED_TOOL_EXAMPLES.length,
        itemListElement: PUBLISHED_TOOL_EXAMPLES.filter((item) => isSafeHttpUrl(item.url)).map(
          (item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.title,
            url: item.url,
          })
        ),
      },
    ],
    []
  );

  const hasAnyFilter = activeTool !== 'すべて' || selectedStyles.length > 0;

  return (
    <>
      <SeoHead
        title="汎用ツールで続ける日記実例（Notion・Obsidian等）｜日記アプリコンシェルジュ"
        description="専用アプリを増やさず、Notion・Obsidian・Appleメモ・Googleスプレッドシート等の汎用ツールで日記を続ける運用実例記事をツール・スタイル別に紹介。"
        path="/diary/methods"
        jsonLd={jsonLd}
      />

      <DiarySubNav />

      {/* Hero with radial-faded dot grid */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 bg-white">
        <div
          className="hero-grid-bg pointer-events-none absolute inset-0 opacity-65"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav
            aria-label="パンくずリスト"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs text-zinc-500"
          >
            <Link to="/" className="transition-colors hover:text-zinc-950">
              総合トップ
            </Link>
            <span className="text-zinc-300">/</span>
            <Link to="/diary" className="transition-colors hover:text-zinc-950">
              日記アプリコンシェルジュ
            </Link>
            <span className="text-zinc-300">/</span>
            <span className="font-medium text-zinc-900">汎用ツール実例</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-600">
              Methods
            </p>
            <h1 className="font-display mt-1.5 text-3xl font-bold leading-tight text-zinc-950 sm:text-4xl lg:text-5xl">
              汎用ツールで続ける日記実例
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              専用の日記アプリを増やさず、普段使っている Notion・Obsidian・標準メモ・スプレッドシートで日記を続けるのも有効な選択肢です。実際の運用フローを紹介する記事を、著作権配慮のテキストリンクで整理しています。
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/diary"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-100 sm:text-sm"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                専用アプリ一覧に戻る
              </Link>
              <a
                href="#methods-list"
                className="group inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 sm:text-sm"
              >
                実例一覧を見る
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <dl className="mt-8 inline-flex flex-wrap items-center divide-x divide-zinc-200 border-t border-zinc-200/80 pt-5 text-sm">
              <div className="pr-6">
                <dt className="text-[11px] font-medium text-zinc-500">登録実例</dt>
                <dd className="font-num mt-0.5 text-xl font-semibold text-zinc-950">
                  {PUBLISHED_TOOL_EXAMPLES.length}
                  <span className="ml-1 text-xs font-normal text-zinc-500">件</span>
                </dd>
              </div>
              <div className="pl-6">
                <dt className="text-[11px] font-medium text-zinc-500">表示ポリシー</dt>
                <dd className="mt-0.5 text-sm font-medium text-zinc-700">
                  画像なし・元記事へ直接リンク
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Tool Mini-Guide Cards */}
      <section
        id="tool-guides"
        aria-labelledby="tool-guides-heading"
        className="mx-auto max-w-7xl px-4 pt-12 pb-4 sm:px-6 lg:px-8"
      >
        <div className="mb-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
            Guide
          </p>
          <h2
            id="tool-guides-heading"
            className="font-display mt-1 text-xl font-bold text-zinc-950 sm:text-2xl"
          >
            ツール別の向いている人・つまずきやすい点
          </h2>
          <p className="mt-1 text-xs text-zinc-500 sm:text-sm">
            カードをクリックすると、下の実例一覧を該当ツールで絞り込みます。
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {TOOL_GUIDES.map((guide) => {
            const isActive = activeTool === guide.targetFilter;
            const count = PUBLISHED_TOOL_EXAMPLES.filter((item) =>
              guide.matchingTools.includes(item.tool)
            ).length;

            return (
              <button
                key={guide.id}
                type="button"
                id={`tool-guide-${guide.id}`}
                aria-pressed={isActive}
                onClick={() => handleGuideClick(guide.targetFilter)}
                className={`group flex h-full flex-col rounded-2xl border bg-white p-5 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-zinc-950 shadow-sm ring-1 ring-zinc-950/10'
                    : 'border-zinc-200/80 shadow-xs hover:border-zinc-400'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-zinc-950">
                      {guide.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                      {guide.subtitle}
                    </p>
                  </div>
                  <span className="font-num shrink-0 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700">
                    {count}件
                  </span>
                </div>

                <div className="mt-4 flex-1 space-y-3 border-t border-zinc-100 pt-4 text-xs leading-relaxed">
                  <div>
                    <p className="font-semibold text-zinc-900">向いている点</p>
                    <ul className="mt-1.5 space-y-1 text-zinc-600">
                      {guide.pros.map((pro) => (
                        <li key={pro} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                            aria-hidden="true"
                          />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="font-semibold text-zinc-900">つまずきやすい点</p>
                    <ul className="mt-1.5 space-y-1 text-zinc-500">
                      {guide.pitfalls.map((pitfall) => (
                        <li key={pitfall} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400"
                            aria-hidden="true"
                          />
                          <span>{pitfall}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs font-medium">
                  <span className={isActive ? 'text-blue-600' : 'text-zinc-700 group-hover:text-zinc-950'}>
                    {isActive ? '絞り込み中・クリックで解除' : 'このツールで絞り込む'}
                  </span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isActive
                        ? 'text-blue-600'
                        : 'text-zinc-400 group-hover:translate-x-0.5 group-hover:text-zinc-950'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Filter Tabs + Text-only Example Cards */}
      <section
        id="methods-list"
        aria-labelledby="methods-list-heading"
        className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-600">
              Examples
            </p>
            <h2
              id="methods-list-heading"
              className="font-display mt-1 text-2xl font-bold text-zinc-950 sm:text-3xl"
            >
              みんなの運用実例記事リンク
            </h2>
          </div>
          <p className="text-xs text-zinc-500">
            ※ OGP・サムネイル画像は使用せず、元記事へのテキストリンクで紹介しています
          </p>
        </div>

        {/* Tool Tabs & Style Filter Panel */}
        <div className="rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-xs sm:p-5">
          <div
            role="tablist"
            aria-label="ツール名で絞り込む"
            className="flex flex-wrap gap-2"
          >
            {GENERAL_TOOL_TABS.map((tab) => {
              const isSelected = activeTool === tab;
              const count = tabCounts[tab] ?? 0;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  id={`tool-tab-${tab === 'すべて' ? 'all' : tab}`}
                  onClick={() => handleSelectTool(tab as 'すべて' | GeneralToolName)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'border-zinc-950 bg-zinc-950 text-white'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950'
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`font-num rounded px-1.5 py-0.5 text-[10px] leading-none ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-zinc-100 text-zinc-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {ALL_TOOL_STYLES.length > 0 && (
            <div className="mt-4 border-t border-zinc-100 pt-4">
              <p className="mb-2 text-[11px] font-semibold text-zinc-500">
                運用スタイルで絞り込む（複数選択可）
              </p>
              <div className="flex flex-wrap gap-1.5">
                {ALL_TOOL_STYLES.map((style) => {
                  const isSelected = selectedStyles.includes(style);
                  return (
                    <button
                      key={style}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleToggleStyle(style)}
                      className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                        isSelected
                          ? 'border-zinc-950 bg-zinc-950 text-white'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950'
                      }`}
                    >
                      {style}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-3">
            <p className="font-num text-xs text-zinc-600 sm:text-sm">
              該当{' '}
              <strong className="text-base font-semibold text-zinc-950">
                {filteredExamples.length}
              </strong>{' '}
              件
            </p>

            {activeTool === 'quick-tools' && (
              <button
                type="button"
                onClick={() => handleSelectTool('すべて')}
                className="inline-flex items-center gap-1 rounded-md border border-blue-200/80 bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-100"
              >
                標準メモ・スプレッドシート等で絞り込み中
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            )}

            {hasAnyFilter && (
              <button
                type="button"
                id="methods-reset-filters"
                onClick={handleResetFilters}
                className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-950"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                条件をリセット
              </button>
            )}
          </div>
        </div>

        {/* Example Cards / Empty States */}
        {PUBLISHED_TOOL_EXAMPLES.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-zinc-300 bg-[#FAFAFA] px-6 py-16 text-center">
            <p className="text-base font-semibold text-zinc-950">
              公開中の運用実例記事はまだ登録されていません
            </p>
            <p className="mt-2 text-sm text-zinc-500">
              Notion・Obsidian・標準メモなどで日記を続けるおすすめ記事があれば、フォームからぜひ推薦してください。
            </p>
            <a
              href={SITE_CONFIG.forms.recommendReview}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
            >
              実例記事を推薦する
              <ExternalLink className="h-4 w-4 text-zinc-300" aria-hidden="true" />
            </a>
          </div>
        ) : filteredExamples.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-zinc-300 bg-[#FAFAFA] px-6 py-16 text-center">
            <p className="text-base font-semibold text-zinc-950">
              選択した条件に一致する実例記事が見つかりませんでした
            </p>
            <p className="mt-2 text-sm text-zinc-500">
              ツールのタブや運用スタイルの選択を少し緩めてみてください。
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              絞り込みをリセットする
            </button>
          </div>
        ) : (
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {filteredExamples.map((item) => (
              <li key={item.id} className="h-full">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modern-card group flex h-full flex-col rounded-2xl p-5"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md border border-zinc-200/80 bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold text-zinc-800">
                      {item.tool}
                    </span>
                    <span className="font-medium text-zinc-600">{item.sourceName}</span>
                    {item.isPaid && (
                      <span className="rounded-md border border-zinc-300 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-zinc-700">
                        有料記事
                      </span>
                    )}
                    {item.status === 'draft' && (
                      <span className="rounded-md border border-zinc-300 bg-zinc-50 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-500">
                        下書き
                      </span>
                    )}
                    <span className="font-num ml-auto text-[11px] text-zinc-400">
                      {item.updatedAt}
                    </span>
                  </div>

                  <div className="mt-3 flex items-start justify-between gap-3">
                    <h3 className="jp-phrase-wrap text-sm font-semibold leading-snug text-zinc-950 transition-colors group-hover:text-blue-600 sm:text-[15px]">
                      {item.title}
                    </h3>
                    <ExternalLink
                      className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-blue-600"
                      aria-hidden="true"
                    />
                  </div>

                  {item.comment && (
                    <p className="mt-2.5 flex-1 text-xs leading-relaxed text-zinc-600 sm:text-[13px]">
                      {item.comment}
                    </p>
                  )}

                  {item.styles.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-zinc-100 pt-3">
                      {item.styles.map((style) => (
                        <span
                          key={style}
                          className="rounded-md border border-zinc-200/70 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-600"
                        >
                          {style}
                        </span>
                      ))}
                    </div>
                  )}
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Bottom CTAs */}
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-[#FAFAFA] p-6">
            <div>
              <h2 className="font-display text-lg font-bold text-zinc-950">
                やっぱり専用アプリから探したい方へ
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                設定の手間なくすぐ書きたい、過去振り返りや生体ロックを重視したい場合は、日本語UI対応の日記専用アプリを10軸の条件で比較できます。
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link
                to="/diary"
                className="group inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 sm:text-sm"
              >
                日記アプリコンシェルジュを見る
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/diary#quiz"
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-100 sm:text-sm"
              >
                <Compass className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                30秒タイプ診断
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs">
            <div>
              <h2 className="font-display text-lg font-bold text-zinc-950">
                自分の運用実例記事の掲載リクエスト・取り下げ依頼
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                note・Zenn・個人ブログなどで公開している日記運用の実例記事の自薦・他薦や、掲載情報の修正・取り下げ依頼をGoogleフォームで受け付けています。
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.forms.recommendReview}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-300 hover:bg-zinc-100 sm:text-sm"
              >
                実例記事を掲載リクエスト
                <ExternalLink className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.forms.correctionRequest}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 sm:text-sm"
              >
                修正・取り下げ依頼
                <ExternalLink className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
