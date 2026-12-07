(() => {
  const en = document.documentElement.lang === 'en';
  const strings = {'打开导航':'Open navigation','关闭导航':'Close navigation',
    '共 ':'Total ',' 篇':' papers','近一年 ':'Past year: ',' 篇论文':' papers',
    '论文分页':'Publication pages','没有找到匹配的论文':'No matching publications',
    '试试更短的关键词，或选择其他年份。':'Try a shorter keyword or another year.',
    '找到 ':'Found ','全部 ':'All ','清除筛选 ×':'Clear filters ×',
    '← 上一页':'← Previous','下一页 →':'Next →','适应窗口':'Fit to window',
    '原始尺寸':'Original size','论文图示':'Paper figure','点击放大论文图示':'Click to enlarge the paper figure'};
  window.McsipI18n = {t: value => en ? (strings[value] || value) : value};
  const syncSwitch = link => {
    const url = new URL(link.href, location.href);
    url.search = location.search;
    url.hash = location.hash;
    link.href = url.href;
  };
  document.querySelectorAll('[data-language-switch]').forEach(link => {
    ['pointerenter','focus','click'].forEach(event => link.addEventListener(event, () => syncSwitch(link)));
    syncSwitch(link);
  });
})();
