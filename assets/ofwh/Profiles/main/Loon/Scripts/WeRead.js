const overrides = {
  __proto__: null,

  // 发现页与消息提醒
  discover: 0,
  discoverFeed: 0,
  browseUpdate: 0,
  notifCount: 0,
  storyfeed: 0,
  storyfeedUpdated: 0,
  readingExchange: 0,
  friendReviewUpdate: 0,
  gift: true,
  giftCount: 6,

  // 更新提示
  upgrade: 0,
  upgrade_query_interval: 604800,
  upgrade_seconds_to_notify: 604800,

  // 日志上报与广告
  allowScreenshotReport: 0,
  metrickit_diagnostic_upload_enabled: 0,
  metrickit_enabled: 0,
  reader_ads_enabled: 0,
  rmonitor_metrickit_enabled: 0,
  rn_monitor_error: 0,
  rn_sentry_enabled: 0,
  rtl_cls_upload_enabled: 0,
  rtl_upload_enabled: 0,

  // 阅读设置
  ttsTimeoutSecond: 1,
  tts_audio_preload_count: 5,
  notice_title: 'Loon Script',
  showTeenModeAlert: 0,
  detectDiskSpaceInterval: 43200,
  normal_reward_ad: '{"timeoutSeconds":1}',
};

// 同步设置可能嵌在不同层级。只修改已有字段，保留其他内容。
function applyOverrides(data) {
  let changed = false;

  for (const key in data) {
    const value = data[key];
    if (key in overrides) {
      if (value === overrides[key]) continue;
      data[key] = overrides[key];
      changed = true;
    } else if (value && typeof value === 'object') {
      if (applyOverrides(value)) changed = true;
    }
  }

  return changed;
}

function rewriteSync() {
  if ($request.method !== 'POST') return {};
  if (!$request.url.includes('mobileSync')) return {};

  const { body } = $response;
  if (typeof body !== 'string' || !body.includes('upgrade')) return {};

  const data = JSON.parse(body);
  if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
  if (!applyOverrides(data)) return {};

  return { body: JSON.stringify(data) };
}

let result = {};
try {
  result = rewriteSync();
} catch {
  // 同步数据异常时保留原响应。
}
$done(result);
