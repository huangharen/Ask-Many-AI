const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const storeKey = "ask-many-ai-state-v6";
const synthesisWindowId = "__answer_synthesis__";
const folderIconThemeByColor = {
  "#22a893": "green",
  "#3b82f6": "blue",
  "#7167e8": "purple",
  "#d85f74": "red",
  "#d68b32": "orange",
  "#59636f": "gray"
};
const folderIconThemes = new Set(Object.values(folderIconThemeByColor));

const providerTemplates = {
  deepseek: {
    label: "DeepSeek",
    group: "domestic",
    icon: "deepseek.svg",
    docUrl: "https://api-docs.deepseek.com/",
    baseUrl: "https://api.deepseek.com",
    note: "国产 / OpenAI 兼容"
  },
  qwen: {
    label: "阿里云百炼",
    group: "domestic",
    icon: "qwen.svg",
    docUrl: "https://help.aliyun.com/zh/model-studio/developer-reference/compatibility-of-openai-with-dashscope",
    baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    note: "国产 / OpenAI 兼容"
  },
  doubao: {
    label: "豆包",
    group: "domestic",
    icon: "doubao.svg",
    docUrl: "https://www.volcengine.com/docs/82379/1298454",
    baseUrl: "https://ark.cn-beijing.volces.com/api/v3",
    note: "国产 / OpenAI 兼容"
  },
  zhipu: {
    label: "智谱开放平台",
    group: "domestic",
    icon: "zhipu.svg",
    docUrl: "https://docs.bigmodel.cn/cn/guide/start/model-overview",
    baseUrl: "https://open.bigmodel.cn/api/paas/v4",
    note: "国产 / OpenAI 兼容"
  },
  kimi: {
    label: "月之暗面",
    group: "domestic",
    icon: "kimi.svg",
    docUrl: "https://platform.moonshot.cn/docs/api-reference",
    baseUrl: "https://api.moonshot.cn/v1",
    note: "国产 / OpenAI 兼容"
  },
  modelscope: {
    label: "ModelScope 魔搭",
    group: "domestic",
    icon: "modelscope.svg",
    docUrl: "https://modelscope.cn/docs/model-service/API-Inference/intro",
    baseUrl: "https://api-inference.modelscope.cn/v1",
    note: "国产 / OpenAI 兼容"
  },
  siliconcloud: {
    label: "硅基流动",
    group: "domestic",
    icon: "siliconcloud.svg",
    docUrl: "https://docs.siliconflow.cn/",
    baseUrl: "https://api.siliconflow.cn/v1",
    note: "国产 / OpenAI 兼容"
  },
  qianfan: {
    label: "百度千帆",
    group: "domestic",
    icon: "baiducloud.svg",
    docUrl: "https://cloud.baidu.com/doc/WENXINWORKSHOP/s/Fm2vrveyu",
    baseUrl: "https://qianfan.baidubce.com/v2",
    note: "国产 / OpenAI 兼容"
  },
  volcengine: {
    label: "火山引擎",
    group: "domestic",
    icon: "volcengine.svg",
    docUrl: "https://www.volcengine.com/docs/82379/1298454",
    baseUrl: "https://ark.cn-beijing.volces.com/api/v3",
    note: "国产 / OpenAI 兼容"
  },
  githubmodels: {
    label: "GitHub Models",
    group: "foreign",
    icon: "github.svg",
    docUrl: "https://docs.github.com/en/github-models",
    baseUrl: "https://models.github.ai/inference",
    note: "GitHub Models / OpenAI 兼容"
  },
  dmxapi: {
    label: "DMXAPI",
    group: "third",
    initial: "D",
    baseUrl: "",
    note: "第三方聚合 / 自填地址"
  },
  zeroone: {
    label: "零一万物",
    group: "domestic",
    icon: "zeroone.svg",
    docUrl: "https://platform.lingyiwanwu.com/docs",
    baseUrl: "https://api.lingyiwanwu.com/v1",
    note: "国产 / OpenAI 兼容"
  },
  grok: {
    label: "Grok",
    group: "foreign",
    icon: "grok.svg",
    docUrl: "https://docs.x.ai/docs",
    baseUrl: "https://api.x.ai/v1",
    note: "xAI / OpenAI 兼容"
  },
  baichuan: {
    label: "百川",
    group: "domestic",
    icon: "baichuan.svg",
    docUrl: "https://platform.baichuan-ai.com/docs/api",
    baseUrl: "https://api.baichuan-ai.com/v1",
    note: "国产 / OpenAI 兼容"
  },
  stepfun: {
    label: "阶跃星辰",
    group: "domestic",
    icon: "stepfun.svg",
    docUrl: "https://platform.stepfun.com/docs/llm/text",
    baseUrl: "https://api.stepfun.com/v1",
    note: "国产 / OpenAI 兼容"
  },
  minimax: {
    label: "MiniMax",
    group: "domestic",
    icon: "minimax.svg",
    docUrl: "https://platform.minimaxi.com/docs/api-reference/text-openai-api",
    baseUrl: "https://api.minimaxi.com/v1",
    note: "国产 / OpenAI 兼容"
  },
  groq: {
    label: "Groq",
    group: "foreign",
    icon: "groq.svg",
    docUrl: "https://console.groq.com/docs",
    baseUrl: "https://api.groq.com/openai/v1",
    note: "Groq / OpenAI 兼容"
  },
  cherryin: {
    label: "CherryIN",
    group: "third",
    initial: "IN",
    baseUrl: "",
    note: "第三方聚合 / 自填地址"
  },
  o3: {
    label: "O3",
    group: "third",
    initial: "O3",
    baseUrl: "",
    note: "第三方聚合 / 自填地址"
  },
  aihubmix: {
    label: "AiHubMix",
    group: "third",
    icon: "aihubmix.svg",
    docUrl: "https://docs.aihubmix.com/",
    baseUrl: "https://aihubmix.com/v1",
    note: "第三方聚合 / OpenAI 兼容"
  },
  ocoolai: {
    label: "ocoolAI",
    group: "third",
    initial: "o",
    baseUrl: "",
    note: "第三方聚合 / 自填地址"
  },
  aionly: {
    label: "唯一 AI (AiOnly)",
    group: "third",
    initial: "AI",
    baseUrl: "",
    note: "第三方聚合 / 自填地址"
  },
  openai: {
    label: "OpenAI",
    group: "foreign",
    icon: "openai.svg",
    docUrl: "https://platform.openai.com/docs/models",
    baseUrl: "https://api.openai.com/v1",
    note: "Responses API"
  },
  anthropic: {
    label: "Anthropic",
    group: "foreign",
    icon: "anthropic.svg",
    docUrl: "https://docs.anthropic.com/en/docs/about-claude/models",
    baseUrl: "https://api.anthropic.com/v1",
    note: "Messages API"
  },
  gemini: {
    label: "Gemini",
    group: "foreign",
    icon: "gemini.svg",
    docUrl: "https://ai.google.dev/gemini-api/docs/models",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta",
    note: "Gemini API"
  },
  openrouter: {
    label: "OpenRouter",
    group: "foreign",
    icon: "openrouter.svg",
    docUrl: "https://openrouter.ai/docs",
    baseUrl: "https://openrouter.ai/api/v1",
    note: "模型路由 / OpenAI 兼容"
  },
  ollama: {
    label: "Ollama",
    group: "foreign",
    icon: "ollama.svg",
    docUrl: "https://github.com/ollama/ollama/blob/main/docs/api.md",
    baseUrl: "http://127.0.0.1:11434",
    note: "本地模型"
  },
  custom: {
    label: "自定义",
    group: "custom",
    initial: "+",
    baseUrl: "",
    note: "自定义 OpenAI 兼容接口"
  }
};

const defaultSlots = [
  { x: 18, y: 18 },
  { x: 50, y: 18 },
  { x: 82, y: 18 },
  { x: 18, y: 51 },
  { x: 82, y: 51 },
  { x: 18, y: 84 },
  { x: 50, y: 84 },
  { x: 82, y: 84 }
];

const resizeDirections = ["n", "e", "s", "w", "ne", "nw", "se", "sw"];

let unsubscribe = null;
let pointerJob = null;
let canvasPanJob = null;
let liquidDragJob = null;
let dragDepth = 0;
let historyRenameTarget = null;
let stageTitleRenameChatId = "";
let historyContextTarget = null;
let historyPointerDrag = null;
let historySuppressClickUntil = 0;
let mathRenderFrame = null;
let streamSaveTimer = null;
let renderedOnce = false;
let saveIdleHandle = null;
let saveTimer = null;
let providerSwitchFrame = null;
let appBooted = false;
let storageWarningShown = false;
let unsubscribeWindowState = null;
let windowIsMaximized = false;
let tokenVisibilityFrame = null;
let tokenUsagePortal = null;
let tokenUsagePortalOwner = null;
let answerPaintTimer = null;
let answerPaintFrame = null;
const answerPaintQueue = new Map();
const markdownElementCache = new WeakMap();
const answerActionRevealTimers = new WeakMap();

function uid() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function showFatal(error) {
  document.body.innerHTML = `<pre style="white-space:pre-wrap;padding:24px;font:14px Consolas;color:#ffb4ab;background:#171b21;min-height:100vh">${esc(error?.stack || error?.message || error)}</pre>`;
}

function reportRuntimeError(error) {
  console.error(error);
  if (appBooted && $("#app")?.children.length) {
    toast("操作未完成，请重试");
    return;
  }
  showFatal(error);
}

window.addEventListener("error", event => reportRuntimeError(event.error || event.message));
window.addEventListener("unhandledrejection", event => {
  event.preventDefault();
  reportRuntimeError(event.reason);
});

if (!window.askManyApi) {
  let callback = null;
  window.askManyApi = {
    start: async ({ requestId, model, prompt, messages }) => {
      const latestPrompt = [...(messages || [])].reverse().find(message => message.role === "user")?.content || prompt;
      setTimeout(() => callback?.({ requestId, modelId: model.id, type: "status", text: model.thinking ? "思考中" : "输出中" }), 120);
      if (model.thinking) setTimeout(() => callback?.({ requestId, modelId: model.id, type: "thinking", text: "正在分析问题、核对上下文并组织回答。" }), 220);
      setTimeout(() => callback?.({ requestId, modelId: model.id, type: "delta", text: `**预览回答**\n\n你刚才问：${latestPrompt.slice(0, 80)}` }), 300);
      setTimeout(() => callback?.({ requestId, modelId: model.id, type: "usage", usage: { read: 36, think: model.thinking ? 12 : 0, output: 28, total: model.thinking ? 40 : 28, exact: true } }), 500);
      setTimeout(() => callback?.({ requestId, modelId: model.id, type: "done", text: "完成" }), 600);
      return { ok: true };
    },
    abort: async () => ({ ok: true }),
    listModels: async () => ({ ok: true, models: [] }),
    healthTest: async () => {
      await new Promise(resolve => setTimeout(resolve, 420));
      return { ok: true, seconds: 0.42, preview: "OK" };
    },
    onChunk: fn => {
      callback = fn;
      return () => {
        callback = null;
      };
    }
  };
}

if (!window.askManyWindow) {
  window.askManyWindow = {
    minimize() {},
    maximize() {},
    close() {},
    isMaximized: async () => false,
    onMaximizedChange: () => () => {}
  };
}

const state = loadState();
const popupExitPromises = new WeakMap();
let mentionMotionVersion = 0;
let clearConfirmTarget = "";
const popupLayerSelector = [
  ".modal-layer", ".model-picker-layer", ".key-layer", ".hidden-layer",
  ".answer-model-layer", ".provider-confirm-layer", ".hidden-confirm-layer"
].join(",");
const popupPanelSelector = [
  ".panel.modal", ".model-picker", ".key-modal", ".hidden-window-modal",
  ".answer-model-dialog", ".provider-confirm", ".hidden-confirm"
].join(",");

function popupExitDuration() {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return 1;
  return state.settings.motion === "high" ? 280 : state.settings.motion === "medium" ? 220 : 140;
}

function animatePopupExit(element) {
  if (!element?.isConnected || typeof element.animate !== "function") return Promise.resolve();
  const existing = popupExitPromises.get(element);
  if (existing) return existing;

  const duration = popupExitDuration();
  const easing = "cubic-bezier(.4, 0, 1, 1)";
  const promise = new Promise(resolve => {
    element.dataset.popupClosing = "true";
    element.style.pointerEvents = "none";
    const isLayer = element.matches(popupLayerSelector);
    const animations = [];

    if (isLayer) {
      animations.push(element.animate([
        { opacity: 1 },
        { opacity: 0 }
      ], { duration, easing, fill: "forwards" }));
      const panel = element.querySelector(popupPanelSelector);
      if (panel) {
        animations.push(panel.animate([
          { opacity: 1, transform: "translateY(0) scale(1)" },
          { opacity: 0, transform: "translateY(10px) scale(.975)" }
        ], { duration, easing, fill: "forwards" }));
      }
    } else {
      animations.push(element.animate([
        { opacity: 1, transform: "translateY(0) scale(1)" },
        { opacity: 0, transform: "translateY(7px) scale(.975)" }
      ], { duration, easing, fill: "forwards" }));
    }

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      animations.forEach(animation => animation.cancel());
      element.style.pointerEvents = "";
      delete element.dataset.popupClosing;
      popupExitPromises.delete(element);
      resolve();
    };
    const fallback = setTimeout(finish, duration + 80);
    Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
      clearTimeout(fallback);
      finish();
    });
  });
  popupExitPromises.set(element, promise);
  return promise;
}

function defaultState() {
  return {
    setupDone: false,
    setupStep: 0,
    activeChatId: null,
    draft: "",
    attachments: [],
    chats: [],
    historyFolders: [],
    selectedHistoryFolderId: "",
    running: {},
    layouts: {},
    windowOrder: [],
    canvasView: { x: 0, y: 0, scale: 1 },
    cardHeadersHidden: false,
    cardActionsHidden: false,
    cardThinkingHidden: false,
    answerModelId: "",
    answerModelPickerOpen: false,
    centerComposerOpen: false,
    zoomControlOpen: false,
    favorites: [],
    serverModels: [],
    serverProvider: "openrouter",
    serverMessage: "",
    fetchingModels: false,
    modelPickerProvider: "",
    liveCatalogVersion: 1,
    layoutVersion: 4,
    settingsDefaultsVersion: 3,
    selectedProvider: "deepseek",
    providerSearch: "",
    providerConfigs: {},
    hiddenProviders: [],
    providerDeleteCandidate: "",
    keyModalProvider: "",
    modelDrafts: {},
    modelFamilyCollapsed: {},
    openModelMenuId: "",
    continueComposerModelId: "",
    continueDrafts: {},
    mentionOpen: false,
    hiddenPanelOpen: false,
    hiddenClearConfirmOpen: false,
    healthTests: {},
    catalogCollapsed: {
      common: false,
      domestic: false,
      foreign: false,
      server: false,
      custom: false,
      active: false
    },
    historyCollapsed: false,
    settings: {
      temperature: 1,
      maxTokens: 4096,
      contextLength: 1000000,
      thinkingEffort: "medium",
      webSearch: false,
      searchProvider: "both",
      theme: "system",
      themeColor: "#7167e8",
      themeColorSource: "preset",
      folderIconTheme: "purple",
      surfaceOpacity: 100,
      windowControls: "mac",
      surfaceStyle: "balanced",
      fontSize: "standard",
      motion: "medium",
      tokenMetric: "total"
    },
    customDraft: { label: "", provider: "custom", baseUrl: "", apiKey: "", model: "", thinking: true },
    panel: "",
    models: []
  };
}

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(storeKey) || "{}");
    const value = { ...defaultState(), ...stored };
    if (stored.liveCatalogVersion !== 1) {
      const oldAutomaticModels = new Set([
        "deepseek::deepseek-chat",
        "qwen::qwen-plus",
        "kimi::kimi-k2"
      ]);
      value.models = (stored.models || []).filter(model => !oldAutomaticModels.has(`${model.provider}::${model.model}`));
      value.liveCatalogVersion = 1;
    }
    if (stored.layoutVersion !== 4) {
      value.layouts = {};
      value.windowOrder = [];
      value.canvasView = { x: 0, y: 0, scale: 1 };
      value.layoutVersion = 4;
    }
    const storedSettingsVersion = Number(stored.settingsDefaultsVersion) || 0;
    if (storedSettingsVersion < 2) {
      const legacySettings = stored.settings || {};
      value.settings = { ...(value.settings || {}) };
      if (legacySettings.temperature === undefined || Number(legacySettings.temperature) === 0.7) value.settings.temperature = 1;
      if (legacySettings.contextLength === undefined || Number(legacySettings.contextLength) === 128000) value.settings.contextLength = 1000000;
      if (legacySettings.surfaceOpacity === undefined || Number(legacySettings.surfaceOpacity) === 82) value.settings.surfaceOpacity = 100;
      if (!legacySettings.searchProvider || legacySettings.searchProvider === "auto") value.settings.searchProvider = "both";
    }
    if (storedSettingsVersion < 3) {
      const legacySettings = stored.settings || {};
      value.settings = { ...(value.settings || {}) };
      const legacyColor = String(legacySettings.themeColor || "#22a893").toLowerCase();
      if (legacySettings.themeColorSource !== "custom" && legacyColor === "#22a893") {
        value.settings.themeColor = "#7167e8";
        value.settings.themeColorSource = "preset";
        value.settings.folderIconTheme = "purple";
      }
    }
    value.settingsDefaultsVersion = 3;
    return normalizeState(value);
  } catch {
    return defaultState();
  }
}

function normalizeState(value) {
  const defaults = defaultState();
  value.running = {};
  value.layouts ||= {};
  value.windowOrder = Array.isArray(value.windowOrder) ? [...new Set(value.windowOrder.map(String))] : [];
  value.canvasView = { ...defaults.canvasView, ...(value.canvasView || {}) };
  value.canvasView.x = Number(value.canvasView.x) || 0;
  value.canvasView.y = Number(value.canvasView.y) || 0;
  value.canvasView.scale = clamp(Number(value.canvasView.scale) || 1, 0.18, 2.5);
  value.cardHeadersHidden = Boolean(value.cardHeadersHidden);
  value.cardActionsHidden = Boolean(value.cardActionsHidden);
  value.cardThinkingHidden = Boolean(value.cardThinkingHidden);
  value.answerModelId = String(value.answerModelId || "");
  value.answerModelPickerOpen = false;
  value.centerComposerOpen = false;
  value.zoomControlOpen = false;
  value.attachments ||= [];
  value.chats ||= [];
  value.historyFolders = normalizeHistoryFolders(value.historyFolders);
  const historyFolderIds = new Set(value.historyFolders.map(folder => folder.id));
  value.selectedHistoryFolderId = historyFolderIds.has(String(value.selectedHistoryFolderId || ""))
    ? String(value.selectedHistoryFolderId)
    : "";
  value.models ||= defaults.models;
  normalizeChats(value.chats);
  for (const chat of value.chats) {
    chat.folderId = historyFolderIds.has(String(chat.folderId || "")) ? String(chat.folderId) : "";
  }
  value.favorites ||= [];
  value.serverModels = [];
  value.serverProvider ||= "openrouter";
  value.serverMessage ||= "";
  value.fetchingModels = false;
  value.modelPickerProvider = "";
  value.selectedProvider = providerTemplates[value.selectedProvider] ? value.selectedProvider : "deepseek";
  value.providerSearch ||= "";
  value.providerConfigs ||= {};
  value.hiddenProviders = [...new Set(Array.isArray(value.hiddenProviders) ? value.hiddenProviders : [])]
    .filter(provider => provider !== "custom" && providerTemplates[provider]);
  value.providerDeleteCandidate = "";
  const oldMiniMaxBases = new Set(["https://api.minimax.chat/v1", "https://api.minimax.chat"]);
  const miniMaxConfig = value.providerConfigs.minimax;
  if (miniMaxConfig && oldMiniMaxBases.has(String(miniMaxConfig.baseUrl || "").replace(/\/+$/, ""))) {
    miniMaxConfig.baseUrl = providerTemplates.minimax.baseUrl;
  }
  for (const model of value.models) {
    if (model.provider === "minimax" && oldMiniMaxBases.has(String(model.baseUrl || "").replace(/\/+$/, ""))) {
      model.baseUrl = providerTemplates.minimax.baseUrl;
    }
  }
  for (const provider of Object.keys(providerTemplates)) {
    const config = value.providerConfigs[provider] ||= {};
    if (typeof config.enabled !== "boolean") {
      config.enabled = value.models.some(model => model.provider === provider && model.enabled);
    }
  }
  value.keyModalProvider = providerTemplates[value.keyModalProvider] ? value.keyModalProvider : "";
  value.modelDrafts ||= {};
  value.modelFamilyCollapsed ||= {};
  value.openModelMenuId ||= "";
  value.continueComposerModelId ||= "";
  value.continueDrafts ||= {};
  value.mentionOpen = false;
  value.hiddenPanelOpen = false;
  value.hiddenClearConfirmOpen = false;
  value.healthTests = {};
  value.customDraft = { ...defaults.customDraft, ...(value.customDraft || {}) };
  value.settings = { ...defaults.settings, ...(value.settings || {}) };
  const temperature = Number(value.settings.temperature);
  const contextLength = Number(value.settings.contextLength);
  const surfaceOpacity = Number(value.settings.surfaceOpacity);
  value.settings.temperature = clamp(Number.isFinite(temperature) ? temperature : 1, 0, 2);
  value.settings.contextLength = clamp(Number.isFinite(contextLength) ? contextLength : 1000000, 1000, 1000000);
  value.settings.webSearch = Boolean(value.settings.webSearch);
  value.settings.surfaceOpacity = clamp(Number.isFinite(surfaceOpacity) ? surfaceOpacity : 100, 35, 100);
  if (value.settings.searchProvider === "auto") value.settings.searchProvider = "both";
  if (!["both", "baidu", "bing"].includes(value.settings.searchProvider)) value.settings.searchProvider = "both";
  value.settingsDefaultsVersion = 3;
  value.settings.themeColor = normalizeHexColor(value.settings.themeColor, defaults.settings.themeColor);
  const mappedFolderTheme = folderIconThemeByColor[value.settings.themeColor];
  if (!folderIconThemes.has(value.settings.folderIconTheme)) {
    value.settings.folderIconTheme = mappedFolderTheme || closestFolderIconTheme(value.settings.themeColor);
  }
  if (!["preset", "custom"].includes(value.settings.themeColorSource)) {
    value.settings.themeColorSource = mappedFolderTheme ? "preset" : "custom";
  }
  if (value.settings.themeColorSource === "preset" && mappedFolderTheme) {
    value.settings.folderIconTheme = mappedFolderTheme;
  }
  if (!["soft", "balanced", "clear"].includes(value.settings.surfaceStyle)) value.settings.surfaceStyle = "balanced";
  if (!["total", "read", "think", "output"].includes(value.settings.tokenMetric)) value.settings.tokenMetric = "total";
  if (!value.models.some(model => model.id === value.answerModelId)) value.answerModelId = "";
  value.catalogCollapsed = { ...defaults.catalogCollapsed, ...(value.catalogCollapsed || {}) };
  value.historyCollapsed = Boolean(value.historyCollapsed);
  return value;
}

function normalizeHistoryFolders(folders) {
  const seen = new Set();
  return (Array.isArray(folders) ? folders : []).flatMap(folder => {
    const id = String(folder?.id || "").trim();
    if (!id || seen.has(id)) return [];
    seen.add(id);
    const name = String(folder?.name || "").trim().slice(0, 60) || "未命名文件夹";
    return [{ id, name, collapsed: Boolean(folder?.collapsed) }];
  });
}

function normalizeChats(chats) {
  for (const chat of chats) {
    chat.answers ||= {};
    chat.hiddenWindowIds = (chat.hiddenWindowIds || []).filter(id => id !== synthesisWindowId);
    chat.removedWindowIds = (chat.removedWindowIds || []).filter(id => id !== synthesisWindowId);
    if (chat.synthesis) {
      chat.synthesis.turns ||= [];
      for (const turn of chat.synthesis.turns) normalizeTurnUsage(turn);
    }
    for (const answer of Object.values(chat.answers)) {
      if (Array.isArray(answer.turns) && answer.turns.length) {
        for (const turn of answer.turns) {
          if (turn.status === "连接中") turn.status = "已停止";
          migrateThinkTags(turn);
          normalizeTurnUsage(turn);
          if (!turn.phase) {
            turn.phase = turn.status === "完成" ? "done" : (turn.text ? "output" : turn.thinking ? "thinking" : "idle");
          }
        }
        continue;
      }
      answer.turns = [{
        id: uid(),
        prompt: chat.prompt || "",
        content: chat.prompt || "",
        text: answer.text || "",
        thinking: answer.thinking || "",
        phase: "done",
        status: answer.status || "完成"
      }];
      migrateThinkTags(answer.turns[0]);
      normalizeTurnUsage(answer.turns[0]);
    }
  }
}

function migrateThinkTags(turn) {
  const thoughts = [];
  const text = String(turn.text || "").replace(/<think>([\s\S]*?)<\/think>/gi, (_match, thinking) => {
    if (String(thinking || "").trim()) thoughts.push(String(thinking).trim());
    return "";
  });
  if (!thoughts.length) return;
  turn.text = text.trimStart();
  turn.thinking = [turn.thinking, ...thoughts].filter(Boolean).join("\n\n");
}

function normalizeTurnUsage(turn) {
  const usage = turn.usage || {};
  const storedIsLocal = usage.exact !== true;
  const read = storedIsLocal && Number.isFinite(Number(usage.read))
    ? Number(usage.read)
    : estimateTokenCount(turn.content || turn.prompt || "");
  const think = estimateTokenCount(turn.thinking || "");
  const output = estimateTokenCount(turn.text || "");
  const total = think + output;
  turn.usage = {
    read: Math.max(0, Math.round(read)),
    think: Math.max(0, Math.round(think)),
    output: Math.max(0, Math.round(output)),
    total: Math.max(0, Math.round(total)),
    exact: false
  };
  return turn.usage;
}

function estimateTokenCount(value) {
  const text = String(value || "").trim();
  if (!text) return 0;
  const cjk = (text.match(/[\u3400-\u9fff\uf900-\ufaff]/g) || []).length;
  const rest = text.replace(/[\u3400-\u9fff\uf900-\ufaff]/g, "");
  return Math.max(1, Math.ceil(cjk + rest.length / 4));
}

function save() {
  if (saveIdleHandle || saveTimer) return;
  if (typeof window.requestIdleCallback === "function") {
    saveIdleHandle = window.requestIdleCallback(flushSave, { timeout: 320 });
  } else {
    saveTimer = setTimeout(flushSave, 80);
  }
}

function flushSave() {
  if (saveIdleHandle && typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(saveIdleHandle);
  if (saveTimer) clearTimeout(saveTimer);
  saveIdleHandle = null;
  saveTimer = null;
  const clone = {
    ...state,
    running: {},
    fetchingModels: false,
    serverModels: [],
    modelPickerProvider: "",
    mentionOpen: false,
    answerModelPickerOpen: false,
    zoomControlOpen: false,
    hiddenPanelOpen: false,
    hiddenClearConfirmOpen: false,
    providerDeleteCandidate: "",
    healthTests: {},
    attachments: state.attachments.map(({ name, text }) => ({ name, text }))
  };
  try {
    localStorage.setItem(storeKey, JSON.stringify(clone));
    storageWarningShown = false;
  } catch (error) {
    console.error("Unable to persist application state", error);
    if (!storageWarningShown && appBooted) {
      storageWarningShown = true;
      toast("历史内容较大，本次更改暂未写入本地");
    }
  }
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

function render() {
  hideTokenUsagePopover();
  const ui = captureScrollState();
  applyAppearance();
  document.body.classList.toggle("setup-body", !state.setupDone);
  const template = document.createElement("template");
  template.innerHTML = state.setupDone ? appView() : setupView();
  $("#app").replaceChildren(template.content);
  bindInputs();
  restoreScrollState(ui);
  renderMathContent();
  if (!renderedOnce) {
    renderedOnce = true;
    requestAnimationFrame(() => document.body.classList.add("ui-ready"));
  }
  appBooted = true;
}

function captureScrollState() {
  return {
    providerScroll: $(".provider-scroll")?.scrollTop || 0,
    providerDetail: $(".provider-detail")?.scrollTop || 0,
    modelBox: $(".model-box")?.scrollTop || 0,
    historyList: $(".history-list")?.scrollTop || 0
  };
}

function restoreScrollState(ui) {
  const targets = [
    [".provider-scroll", ui.providerScroll],
    [".provider-detail", ui.providerDetail],
    [".model-box", ui.modelBox],
    [".history-list", ui.historyList]
  ];
  for (const [selector, value] of targets) {
    const element = $(selector);
    if (element) element.scrollTop = value;
  }
}

function applyAppearance() {
  const theme = state.settings.theme || "system";
  const resolved = theme === "system"
    ? (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : theme;
  document.body.dataset.theme = resolved;
  document.body.dataset.controlStyle = state.settings.windowControls || "mac";
  document.body.dataset.surface = state.settings.surfaceStyle || "balanced";
  document.body.dataset.fontSize = state.settings.fontSize || "standard";
  document.body.dataset.motion = state.settings.motion || "medium";
  document.body.dataset.cardHeaders = state.cardHeadersHidden ? "hidden" : "shown";
  document.body.dataset.cardActions = state.cardActionsHidden ? "hidden" : "shown";
  document.body.dataset.cardThinking = state.cardThinkingHidden ? "hidden" : "shown";
  const surfaceOpacity = clamp(Number(state.settings.surfaceOpacity) || 100, 35, 100) / 100;
  document.documentElement.style.setProperty("--window-opacity", surfaceOpacity.toFixed(2));
  document.documentElement.style.setProperty("--window-opacity-strong", Math.min(1, surfaceOpacity + 0.1).toFixed(2));
  const accent = normalizeHexColor(state.settings.themeColor, "#7167e8");
  const rgb = hexToRgb(accent);
  document.documentElement.style.setProperty("--accent", accent);
  document.documentElement.style.setProperty("--accent-rgb", `${rgb.r}, ${rgb.g}, ${rgb.b}`);
  const folderTheme = folderIconThemes.has(state.settings.folderIconTheme)
    ? state.settings.folderIconTheme
    : (folderIconThemeByColor[accent] || closestFolderIconTheme(accent));
  const folderFilter = folderFilterForColor(accent);
  document.body.dataset.folderIcon = folderTheme;
  document.body.dataset.folderFilter = state.settings.themeColorSource === "custom" ? "custom" : "preset";
  document.documentElement.style.setProperty("--folder-filter-hue", `${folderFilter.hue}deg`);
  document.documentElement.style.setProperty("--folder-filter-saturation", String(folderFilter.saturation));
  document.documentElement.style.setProperty("--folder-filter-brightness", String(folderFilter.brightness));
}

function normalizeHexColor(value, fallback = "#7167e8") {
  const color = String(value || "").trim();
  return /^#[0-9a-f]{6}$/i.test(color) ? color.toLowerCase() : fallback;
}

function hexToRgb(value) {
  const color = normalizeHexColor(value).slice(1);
  return {
    r: Number.parseInt(color.slice(0, 2), 16),
    g: Number.parseInt(color.slice(2, 4), 16),
    b: Number.parseInt(color.slice(4, 6), 16)
  };
}

function closestFolderIconTheme(color) {
  const target = hexToRgb(color);
  let bestTheme = "green";
  let bestDistance = Number.POSITIVE_INFINITY;
  for (const [preset, theme] of Object.entries(folderIconThemeByColor)) {
    const rgb = hexToRgb(preset);
    const distance = ((target.r - rgb.r) ** 2) + ((target.g - rgb.g) ** 2) + ((target.b - rgb.b) ** 2);
    if (distance < bestDistance) {
      bestDistance = distance;
      bestTheme = theme;
    }
  }
  return bestTheme;
}

function folderFilterForColor(color) {
  const { r, g, b } = hexToRgb(color);
  const red = r / 255;
  const green = g / 255;
  const blue = b / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const delta = max - min;
  let hue = 0;
  if (delta) {
    if (max === red) hue = ((green - blue) / delta) % 6;
    else if (max === green) hue = ((blue - red) / delta) + 2;
    else hue = ((red - green) / delta) + 4;
    hue *= 60;
    if (hue < 0) hue += 360;
  }
  const lightness = (max + min) / 2;
  const saturation = delta ? delta / (1 - Math.abs((2 * lightness) - 1)) : 0;
  return {
    hue: Math.round((hue - 40 + 360) % 360),
    saturation: (1 + (saturation * 5)).toFixed(2),
    brightness: (.72 + (lightness * .62)).toFixed(2)
  };
}

function setupView() {
  if (state.setupStep === 0) {
    return `
      <div class="setup">
        <section class="setup-card intro">
          <div class="logo app-mark"><img src="./assets/branding/app-icon.png" alt=""></div>
          <h1>Ask Many AI</h1>
          <p>你发出一个问题，多个 AI 同时回答。不同服务商的回答会同时流式出现，方便你并排比较、复制和保存。</p>
          <div class="intro-grid">
            <span>并发提问</span><span>流式输出</span><span>拖拽上传</span><span>窗口整理</span>
          </div>
          <div class="setup-actions">
            <button data-act="setup-skip">跳过</button>
            <button class="primary" data-act="setup-next">下一步</button>
          </div>
        </section>
      </div>`;
  }

  return `
    <div class="setup wide">
      <section class="setup-card setup-models">
        <header class="setup-head">
          <div>
            <h1>选择模型和 API</h1>
            <p>先选国产模型，再选国外模型。你也可以从服务器获取模型，或添加自己的兼容接口。</p>
          </div>
        </header>
        ${modelManagerHtml(false)}
        ${modelPickerHtml()}
        <div class="setup-actions">
          <button data-act="setup-back">上一步</button>
          <button data-act="setup-skip">跳过</button>
          <button class="primary" data-act="setup-done">保存并开始</button>
        </div>
      </section>
    </div>`;
}

function stageTitleLineHtml(chat) {
  const editing = chat && stageTitleRenameChatId === String(chat.id);
  return `
    <div class="stage-title-line" data-stage-title-line>
      ${editing ? `
        <input class="stage-title-input" data-stage-title-input data-id="${esc(chat.id)}"
          value="${esc(chat.title)}" maxlength="60" aria-label="对话标题">` : `
        <h1 title="${esc(chat?.title || "新会话")}">${esc(chat?.title || "新会话")}</h1>
        ${chat ? `<button class="stage-title-rename" data-act="rename-current-chat" title="重命名对话" aria-label="重命名对话"><span class="history-edit-glyph" aria-hidden="true">&#xE70F;</span></button>` : ""}`}
    </div>`;
}

function appView() {
  const chat = currentChat();
  const hiddenCount = chat?.hiddenWindowIds?.length || 0;
  const historyFolder = selectedHistoryFolder();
  const historyFolderCount = selectedHistoryFolderChats().length;
  return `
    <div class="shell">
      ${chromeHtml()}
      <main class="workspace">
        <aside class="side-nav no-select">
          <div class="brand">
            <div class="logo small app-mark"><img src="./assets/branding/app-icon.png" alt=""></div>
            <div><b>Ask Many AI</b><span>多模型回答工作台</span></div>
          </div>
          <button class="primary wide-btn" data-act="new-chat">＋ 新会话</button>
          <button class="model-entry" data-act="open-panel" data-panel="models">
            <span>模型提供商</span><b>${enabledModels().length}</b>
          </button>
          <div class="nav-divider"></div>
          <section class="history-block ${state.historyCollapsed ? "collapsed" : ""}">
            <div class="history-head">
              <button class="history-toggle" data-act="toggle-history" aria-expanded="${state.historyCollapsed ? "false" : "true"}">
                <span>历史对话</span><i class="history-chevron" aria-hidden="true"></i>
              </button>
              <div class="history-head-actions">
                <button class="history-new-folder" data-act="create-history-folder" title="新建文件夹" aria-label="新建文件夹"><i aria-hidden="true"></i></button>
                <button class="history-clear" data-act="clear-history"
                  title="${historyFolder ? `清空“${esc(historyFolder.name)}”中的对话` : "请先选择文件夹"}"
                  ${historyFolder && historyFolderCount ? "" : "disabled"}>清空</button>
              </div>
            </div>
            <div class="history-list">${historyListHtml()}</div>
          </section>
          <div class="nav-bottom">
            <button class="settings-entry" data-act="open-panel" data-panel="settings"><span aria-hidden="true">&#xE713;</span><b>设置</b></button>
          </div>
        </aside>
        <section class="stage">
          <header class="stage-top no-select">
            <div class="stage-heading">
              ${stageTitleLineHtml(chat)}
              <p><i></i>${enabledModels().length} 个模型已启用</p>
            </div>
            <div class="top-actions">
              ${zoomControlHtml()}
              ${cardActionsToggleHtml()}
              ${cardThinkingToggleHtml()}
              ${cardHeaderToggleHtml()}
              <button data-act="open-hidden-windows" ${hiddenCount ? "" : "disabled"}>已隐藏 ${hiddenCount}</button>
              <button class="danger-soft" data-act="clear-current-chat" ${chat ? "" : "disabled"}>清空会话</button>
              <button data-act="arrange">整理窗口</button>
            </div>
          </header>
          ${orbitWorkspaceHtml()}
        </section>
        ${panelView()}
      </main>
      ${hiddenWindowsPanelHtml()}
      ${answerModelPickerLayerHtml()}
      ${clearConfirmHtml()}
      <div class="drop-layer no-select">松开即可上传文件</div>
      <div id="toast" class="toast"></div>
    </div>`;
}

function clearConfirmHtml() {
  if (!clearConfirmTarget) return "";
  const clearingHistory = clearConfirmTarget === "history";
  const folder = clearingHistory ? selectedHistoryFolder() : null;
  const count = clearingHistory ? selectedHistoryFolderChats().length : 1;
  return `
    <div class="hidden-confirm-layer clear-confirm-layer">
      <section class="hidden-confirm clear-confirm" role="dialog" aria-modal="true" aria-label="确认清空">
        <span class="hidden-confirm-mark" aria-hidden="true">!</span>
        <b>${clearingHistory ? `清空“${esc(folder?.name || "所选文件夹")}”？` : "清空当前会话？"}</b>
        <p>${clearingHistory
          ? `将永久删除这个文件夹中的 ${count} 条对话及其内容，文件夹会保留。此操作无法撤销。`
          : "将永久删除当前会话及其全部回答，此操作无法撤销。"}</p>
        <div>
          <button data-act="cancel-clear-confirm">否</button>
          <button class="confirm-danger" data-act="confirm-clear-request">是，清空</button>
        </div>
      </section>
    </div>`;
}

function refreshClearConfirm() {
  $(".clear-confirm-layer")?.remove();
  if (!clearConfirmTarget) return;
  const template = document.createElement("template");
  template.innerHTML = clearConfirmHtml().trim();
  if (template.content.firstElementChild) $(".shell")?.append(template.content.firstElementChild);
}

function requestClearConfirmation(target) {
  if (target === "history" && !selectedHistoryFolder()) return toast("请先选择一个文件夹");
  if (target === "history" && !selectedHistoryFolderChats().length) return;
  if (target === "current-chat" && !currentChat()) return;
  clearConfirmTarget = target;
  refreshClearConfirm();
}

async function cancelClearConfirmation() {
  await animatePopupExit($(".clear-confirm-layer"));
  clearConfirmTarget = "";
  refreshClearConfirm();
}

async function clearHistory() {
  const folder = selectedHistoryFolder();
  if (!folder) return;
  const chats = selectedHistoryFolderChats();
  if (!chats.length) return;
  const chatIds = new Set(chats.map(chat => String(chat.id)));
  const requestIds = Object.entries(state.running)
    .filter(([, run]) => chatIds.has(String(run?.chatId || "")))
    .map(([requestId]) => requestId);
  await Promise.all(requestIds.map(requestId => window.askManyApi.abort(requestId).catch(() => null)));
  for (const requestId of requestIds) delete state.running[requestId];
  const activeRemoved = chatIds.has(String(state.activeChatId || ""));
  state.chats = state.chats.filter(chat => !chatIds.has(String(chat.id)));
  if (activeRemoved) {
    state.activeChatId = state.chats[0]?.id || null;
    state.draft = "";
    state.attachments = [];
    state.mentionOpen = false;
    state.continueComposerModelId = "";
    state.continueDrafts = {};
    state.hiddenPanelOpen = false;
    state.hiddenClearConfirmOpen = false;
    state.centerComposerOpen = false;
  }
  save();
  render();
}

async function confirmClearRequest() {
  const target = clearConfirmTarget;
  if (!target) return;
  await animatePopupExit($(".clear-confirm-layer"));
  clearConfirmTarget = "";
  $(".clear-confirm-layer")?.remove();
  if (target === "history") return clearHistory();
  if (target === "current-chat") return clearCurrentChat();
}

function selectedAnswerModel() {
  return state.models.find(model => String(model.id) === String(state.answerModelId || "")) || null;
}

function answerModelEntryHtml() {
  const selected = selectedAnswerModel();
  return `
    <button class="answer-model-entry ${selected ? "active" : ""}" data-answer-model-entry
      data-act="toggle-answer-model-picker" aria-expanded="${state.answerModelPickerOpen}"
      title="选择负责归纳所有回答的模型">
      <i aria-hidden="true">Σ</i><span>答案模型</span><em aria-hidden="true"></em>
    </button>`;
}

function answerModelControlsHtml() {
  const selected = selectedAnswerModel();
  return `
    <div class="answer-model-controls" data-answer-model-control>
      ${answerModelEntryHtml()}
      <button class="answer-model-thinking card-thinking ${selected?.thinking ? "active" : ""}"
        data-act="toggle-answer-model-thinking" data-id="${esc(selected?.id || "")}"
        aria-pressed="${selected?.thinking ? "true" : "false"}"
        title="${selected ? "切换答案模型的深度思考" : "选择答案模型"}">深度思考</button>
    </div>`;
}

function answerModelPickerLayerHtml() {
  if (!state.answerModelPickerOpen) return "";
  const selected = selectedAnswerModel();
  const models = enabledModels();
  return `
    <div class="answer-model-layer" data-answer-model-layer>
      <section class="answer-model-dialog no-select" role="dialog" aria-modal="true" aria-label="选择答案模型">
        <header><div><b>答案模型</b><span>选择一个模型整理本轮全部回答</span></div><button data-act="close-answer-model-picker" title="关闭">×</button></header>
        <div class="answer-model-options">
          ${models.map(model => `
            <div class="answer-model-option-row">
              <button class="answer-model-option ${model.id === state.answerModelId ? "active" : ""}"
                data-act="select-answer-model" data-id="${esc(model.id)}">
                ${providerIconHtml(model.provider, "card")}
                <span><b>${esc(model.label)}</b><small>${esc(model.model)}</small></span>
                <i aria-hidden="true">${model.id === state.answerModelId ? "✓" : "+"}</i>
              </button>
            </div>`).join("") || `<p>请先启用模型</p>`}
        </div>
        ${selected ? `<button class="answer-model-none" data-act="select-answer-model" data-id="">不使用答案模型</button>` : ""}
      </section>
    </div>`;
}

function refreshAnswerModelControls() {
  $$(`[data-answer-model-control]`).forEach(current => {
    const template = document.createElement("template");
    template.innerHTML = answerModelControlsHtml().trim();
    current.replaceWith(template.content.firstElementChild);
  });
  const currentLayer = $(`[data-answer-model-layer]`);
  const html = answerModelPickerLayerHtml();
  if (!html) return currentLayer?.remove();
  const template = document.createElement("template");
  template.innerHTML = html.trim();
  const next = template.content.firstElementChild;
  if (currentLayer) currentLayer.replaceWith(next);
  else $(".shell")?.append(next);
}

async function closeAnswerModelPicker(afterClose) {
  if (!state.answerModelPickerOpen) return afterClose?.();
  await animatePopupExit($("[data-answer-model-layer]"));
  state.answerModelPickerOpen = false;
  afterClose?.();
  refreshTopPopoverControls();
}

function zoomControlHtml() {
  const percent = Math.round(state.canvasView.scale * 100);
  return `
    <div class="top-popover zoom-control ${state.zoomControlOpen ? "open" : ""}" data-zoom-control>
      <button class="canvas-zoom" data-act="toggle-zoom-control" aria-expanded="${state.zoomControlOpen}"
        title="调节画板缩放">${percent}%</button>
      ${state.zoomControlOpen ? `
        <div class="zoom-popover">
          <input data-role="canvas-zoom" type="range" min="18" max="250" step="1" value="${percent}" aria-label="画板缩放">
        </div>` : ""}
    </div>`;
}

function cardHeaderToggleHtml() {
  const hidden = Boolean(state.cardHeadersHidden);
  const label = hidden ? "显示所有对话框顶栏" : "隐藏所有对话框顶栏";
  return `
    <button class="card-headers-toggle ${hidden ? "active" : ""}" data-act="toggle-card-headers"
      aria-pressed="${hidden}" aria-label="${label}" title="${label}">
      <i aria-hidden="true"></i><span>顶栏</span>
    </button>`;
}

function cardActionsToggleHtml() {
  const hidden = Boolean(state.cardActionsHidden);
  const label = hidden ? "显示所有对话框操作栏" : "隐藏所有对话框操作栏";
  return `
    <button class="card-actions-toggle ${hidden ? "active" : ""}" data-act="toggle-card-actions"
      aria-pressed="${hidden}" aria-label="${label}" title="${label}">
      <i aria-hidden="true"></i><span>操作栏</span>
    </button>`;
}

function cardThinkingToggleHtml() {
  const hidden = Boolean(state.cardThinkingHidden);
  const label = hidden ? "显示所有思考过程" : "隐藏所有思考过程";
  return `
    <button class="card-thinking-toggle ${hidden ? "active" : ""}" data-act="toggle-card-thinking-panels"
      aria-pressed="${hidden}" aria-label="${label}" title="${label}">
      <svg class="lucide-brain-circuit" aria-hidden="true" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"></path>
        <path d="M9 13a4.5 4.5 0 0 0 3-4M6.003 5.125A3 3 0 0 0 6.401 6.5M3.477 10.896a4 4 0 0 1 .585-.396M6 18a4 4 0 0 1-1.967-.516M12 13h4M12 18h6a2 2 0 0 1 2 2v1M12 8h8M16 8V5a2 2 0 0 1 2-2"></path>
        <circle cx="16" cy="13" r=".5"></circle><circle cx="18" cy="3" r=".5"></circle>
        <circle cx="20" cy="21" r=".5"></circle><circle cx="20" cy="8" r=".5"></circle>
      </svg><span>思考栏</span>
    </button>`;
}

function syncCardThinkingVisibility(root = document) {
  const hidden = Boolean(state.cardThinkingHidden);
  const panels = root.matches?.("[data-answer-thinking-wrap]") ? [root] : $$(`[data-answer-thinking-wrap]`, root);
  for (const panel of panels) {
    panel.toggleAttribute("inert", hidden);
    if (hidden) panel.setAttribute("aria-hidden", "true");
    else panel.removeAttribute("aria-hidden");
  }
}

function syncCardThinkingToggle() {
  const button = $("[data-act='toggle-card-thinking-panels']");
  if (!button) return;
  const hidden = Boolean(state.cardThinkingHidden);
  const label = hidden ? "显示所有思考过程" : "隐藏所有思考过程";
  button.classList.toggle("active", hidden);
  button.setAttribute("aria-pressed", String(hidden));
  button.setAttribute("aria-label", label);
  button.title = label;
  syncCardThinkingVisibility();
}

function syncCardActionsVisibility(root = document) {
  const hidden = Boolean(state.cardActionsHidden);
  const footers = root.matches?.("[data-answer-footer]") ? [root] : $$(`[data-answer-footer]`, root);
  for (const footer of footers) {
    footer.toggleAttribute("inert", hidden);
    if (hidden) footer.setAttribute("aria-hidden", "true");
    else footer.removeAttribute("aria-hidden");
  }
}

function syncCardActionsToggle() {
  const button = $("[data-act='toggle-card-actions']");
  if (!button) return;
  const hidden = Boolean(state.cardActionsHidden);
  const label = hidden ? "显示所有对话框操作栏" : "隐藏所有对话框操作栏";
  button.classList.toggle("active", hidden);
  button.setAttribute("aria-pressed", String(hidden));
  button.setAttribute("aria-label", label);
  button.title = label;
  syncCardActionsVisibility();
}

function syncCardHeaderToggle() {
  const button = $("[data-act='toggle-card-headers']");
  if (!button) return;
  const hidden = Boolean(state.cardHeadersHidden);
  const label = hidden ? "显示所有对话框顶栏" : "隐藏所有对话框顶栏";
  button.classList.toggle("active", hidden);
  button.setAttribute("aria-pressed", String(hidden));
  button.setAttribute("aria-label", label);
  button.title = label;
}

function refreshTopPopoverControls() {
  const pairs = [["[data-zoom-control]", zoomControlHtml()]];
  for (const [selector, html] of pairs) {
    const current = $(selector);
    if (!current) continue;
    const template = document.createElement("template");
    template.innerHTML = html.trim();
    current.replaceWith(template.content.firstElementChild);
  }
  refreshAnswerModelControls();
  bindWorkspaceControls($(".top-actions") || document);
}

async function closeZoomPopover(afterClose) {
  if (!state.zoomControlOpen) return afterClose?.();
  await animatePopupExit($(".zoom-popover"));
  state.zoomControlOpen = false;
  afterClose?.();
  refreshTopPopoverControls();
}

function chromeHtml() {
  const style = state.settings.windowControls || "mac";
  if (style === "windows") {
    return `
      <header class="chrome windows no-select">
        <span></span>
        <b>Ask Many AI</b>
        <div class="win-controls">
          <button class="minimize-win" data-act="min" title="最小化" aria-label="最小化"><span aria-hidden="true">&#xE921;</span></button>
          <button class="maximize-win ${windowIsMaximized ? "restore" : ""}" data-act="max" title="${windowIsMaximized ? "还原" : "最大化"}" aria-label="${windowIsMaximized ? "还原" : "最大化"}"><span aria-hidden="true">${windowIsMaximized ? "&#xE923;" : "&#xE922;"}</span></button>
          <button class="close-win" data-act="close" title="关闭" aria-label="关闭"><span aria-hidden="true">&#xE8BB;</span></button>
        </div>
      </header>`;
  }

  return `
    <header class="chrome mac no-select">
      <div class="traffic">
        <button class="traffic-btn close" title="关闭" data-act="close"></button>
        <button class="traffic-btn min" title="最小化" data-act="min"></button>
        <button class="traffic-btn max" title="最大化" data-act="max"></button>
      </div>
      <b>Ask Many AI</b>
      <span></span>
    </header>`;
}

function syncWindowMaximizedControl(maximized) {
  windowIsMaximized = Boolean(maximized);
  const button = $(".maximize-win");
  if (!button) return;
  button.classList.toggle("restore", windowIsMaximized);
  const label = windowIsMaximized ? "还原" : "最大化";
  button.title = label;
  button.setAttribute("aria-label", label);
  const icon = $("span", button);
  if (icon) icon.textContent = String.fromCodePoint(windowIsMaximized ? 0xE923 : 0xE922);
}

function historyListHtml() {
  if (!state.chats.length && !state.historyFolders.length) return "<p>暂无历史</p>";
  const folders = state.historyFolders.map(historyFolderHtml).join("");
  const looseChats = state.chats.filter(chat => !chat.folderId);
  const looseItems = looseChats.map(historyChatItemHtml).join("");
  if (!state.historyFolders.length) return looseItems || "<p>暂无历史</p>";
  return `
    <div class="history-folders">${folders}</div>
    <section class="history-loose ${looseChats.length ? "" : "empty"}" data-history-folder-drop="">
      <div class="history-loose-title"><span>未归档</span><em>${looseChats.length}</em></div>
      <div class="history-loose-items">${looseItems || `<p>可将对话拖到这里</p>`}</div>
    </section>`;
}

function historyChatItemHtml(chat) {
  const id = String(chat.id);
  const editing = historyRenameTarget?.type === "chat" && historyRenameTarget.id === id;
  return `
    <article class="history-item ${id === String(state.activeChatId || "") ? "active" : ""}" data-history-chat-id="${esc(id)}">
      ${id === String(state.activeChatId || "") ? `<i class="history-active-rail" aria-hidden="true"></i>` : ""}
      ${editing ? historyRenameInputHtml("chat", id, chat.title) : `
        <button class="history-open" data-act="open-chat" data-id="${esc(id)}" data-history-drag-chat="${esc(id)}" title="拖动可整理到文件夹，双击可重命名">
          <span data-history-rename-target="chat" data-id="${esc(id)}">${esc(chat.title)}</span>
        </button>
        <div class="history-item-actions">
          <button class="history-rename-chat" data-act="rename-history-chat" data-id="${esc(id)}" title="重命名对话" aria-label="重命名对话"><span class="history-edit-glyph" aria-hidden="true">&#xE70F;</span></button>
        </div>`}
    </article>`;
}

function historyFolderHtml(folder) {
  const chats = state.chats.filter(chat => chat.folderId === folder.id);
  const editing = historyRenameTarget?.type === "folder" && historyRenameTarget.id === folder.id;
  return `
    <section class="history-folder ${folder.collapsed ? "collapsed" : ""} ${folder.id === state.selectedHistoryFolderId ? "selected" : ""}" data-history-folder-drop="${esc(folder.id)}" data-history-folder-id="${esc(folder.id)}">
      <div class="history-folder-head">
        ${editing ? historyRenameInputHtml("folder", folder.id, folder.name) : `
          <button class="history-folder-toggle" data-act="toggle-history-folder" data-id="${esc(folder.id)}" aria-expanded="${folder.collapsed ? "false" : "true"}" title="${folder.collapsed ? "展开" : "折叠"}" aria-label="${folder.collapsed ? "展开" : "折叠"}">
            <i class="history-chevron" aria-hidden="true"></i>
          </button>
          <button class="history-folder-select" data-act="select-history-folder" data-id="${esc(folder.id)}" aria-pressed="${folder.id === state.selectedHistoryFolderId}">
            <i class="history-folder-icon" aria-hidden="true"></i>
            <span data-history-rename-target="folder" data-id="${esc(folder.id)}">${esc(folder.name)}</span>
            <em>${chats.length}</em>
          </button>
          <button class="history-folder-rename" data-act="rename-history-folder" data-id="${esc(folder.id)}" title="重命名文件夹" aria-label="重命名文件夹"><span class="history-edit-glyph" aria-hidden="true">&#xE70F;</span></button>`}
      </div>
      <div class="history-folder-body"><div class="history-folder-content">${chats.length ? chats.map(historyChatItemHtml).join("") : `<p>拖入对话</p>`}</div></div>
    </section>`;
}

function historyRenameInputHtml(type, id, value) {
  return `<input class="history-rename-input" data-history-rename-type="${type}" data-id="${esc(id)}" value="${esc(value)}" maxlength="60" aria-label="${type === "folder" ? "文件夹名称" : "对话名称"}">`;
}

function refreshHistoryList(focusRename = false) {
  const list = $(".history-list");
  if (!list) return;
  const scrollTop = list.scrollTop;
  list.innerHTML = historyListHtml();
  list.scrollTop = scrollTop;
  if (focusRename) requestAnimationFrame(() => {
    const input = $(".history-rename-input", list);
    input?.focus();
    input?.select();
  });
}

function refreshStageTitleLine() {
  const current = $("[data-stage-title-line]");
  if (!current) return;
  const template = document.createElement("template");
  template.innerHTML = stageTitleLineHtml(currentChat()).trim();
  current.replaceWith(template.content.firstElementChild);
}

function startStageTitleRename() {
  const chat = currentChat();
  if (!chat) return;
  stageTitleRenameChatId = String(chat.id);
  refreshStageTitleLine();
  requestAnimationFrame(() => {
    const input = $("[data-stage-title-input]");
    input?.focus();
    input?.select();
  });
}

function finishStageTitleRename(input, commit = true) {
  if (!input || stageTitleRenameChatId !== String(input.dataset.id || "")) return;
  const chat = state.chats.find(item => String(item.id) === stageTitleRenameChatId);
  const value = String(input.value || "").trim().slice(0, 60);
  stageTitleRenameChatId = "";
  if (chat && commit && value) {
    chat.title = value;
    save();
  }
  refreshStageTitleLine();
  refreshHistoryList();
}

function selectedHistoryFolder() {
  return state.historyFolders.find(folder => folder.id === state.selectedHistoryFolderId) || null;
}

function selectedHistoryFolderChats() {
  const folder = selectedHistoryFolder();
  return folder ? state.chats.filter(chat => chat.folderId === folder.id) : [];
}

function syncHistoryHeaderActions() {
  const clear = $(".history-clear");
  if (!clear) return;
  const folder = selectedHistoryFolder();
  const count = selectedHistoryFolderChats().length;
  clear.disabled = !folder || !count;
  clear.title = folder ? `清空“${folder.name}”中的对话` : "请先选择文件夹";
}

function selectHistoryFolder(id) {
  const folder = state.historyFolders.find(item => item.id === String(id));
  if (!folder) return;
  state.selectedHistoryFolderId = folder.id;
  save();
  refreshHistoryList();
  syncHistoryHeaderActions();
}

function animateHistoryActiveRail(previousRect) {
  if (state.settings.motion === "low") return;
  const item = $(".history-item.active");
  const rail = $(".history-active-rail", item || document);
  if (!item || !rail) return;
  const nextRect = item.getBoundingClientRect();
  if (!previousRect) {
    rail.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: "ease-out" });
    return;
  }
  const ghost = document.createElement("i");
  ghost.className = "history-active-rail history-active-rail-motion";
  ghost.style.left = `${nextRect.left}px`;
  ghost.style.top = `${nextRect.top + 6}px`;
  ghost.style.height = `${Math.max(12, nextRect.height - 12)}px`;
  document.body.append(ghost);
  rail.style.opacity = "0";
  const offset = previousRect.top - nextRect.top;
  const duration = state.settings.motion === "high" ? 390 : 280;
  const animation = ghost.animate([
    { transform: `translate3d(0, ${offset}px, 0) scaleY(.72)`, opacity: .7 },
    { transform: "translate3d(0, 0, 0) scaleY(1)", opacity: 1 }
  ], { duration, easing: "cubic-bezier(.16, 1, .3, 1)", fill: "both" });
  animation.finished.finally(() => {
    rail.style.opacity = "";
    ghost.remove();
  });
}

function openHistoryChat(id) {
  const chat = state.chats.find(item => String(item.id) === String(id));
  if (!chat) return;
  const previousRect = $(".history-item.active")?.getBoundingClientRect() || null;
  state.activeChatId = chat.id;
  state.selectedHistoryFolderId = chat.folderId || "";
  state.mentionOpen = false;
  state.continueComposerModelId = "";
  state.hiddenPanelOpen = false;
  state.centerComposerOpen = false;
  stageTitleRenameChatId = "";
  save();
  render();
  requestAnimationFrame(() => animateHistoryActiveRail(previousRect));
}

function uniqueHistoryFolderName() {
  const names = new Set(state.historyFolders.map(folder => folder.name));
  let index = 1;
  let name = "新建文件夹";
  while (names.has(name)) name = `新建文件夹 ${++index}`;
  return name;
}

function createHistoryFolder() {
  const folder = { id: uid(), name: uniqueHistoryFolderName(), collapsed: false };
  state.historyFolders.unshift(folder);
  state.selectedHistoryFolderId = folder.id;
  historyRenameTarget = { type: "folder", id: folder.id };
  save();
  refreshHistoryList(true);
}

function openHistoryContextMenu(event, type, id) {
  const targetId = String(id || "");
  const item = type === "folder"
    ? state.historyFolders.find(folder => folder.id === targetId)
    : state.chats.find(chat => String(chat.id) === targetId);
  if (!item) return;
  event.preventDefault();
  closeModelContextMenu(true);
  closeHistoryContextMenu(true);
  historyContextTarget = { type, id: targetId };

  const menu = document.createElement("section");
  menu.className = "history-context-menu no-select";
  menu.setAttribute("role", "menu");
  menu.innerHTML = `
    <header><div><b>${esc(item.name || item.title)}</b><span>${type === "folder" ? "文件夹" : "历史对话"}</span></div></header>
    <button class="context-delete" data-act="delete-history-context" data-type="${type}" data-id="${esc(targetId)}">
      <span aria-hidden="true">&#xE74D;</span>${type === "folder" ? "删除文件夹" : "删除对话"}
    </button>
    ${type === "folder" ? `<small>文件夹中的对话将移到未归档</small>` : ""}`;
  $("#app").append(menu);
  const rect = menu.getBoundingClientRect();
  menu.style.left = `${clamp(event.clientX, 8, window.innerWidth - rect.width - 8)}px`;
  menu.style.top = `${clamp(event.clientY, 50, window.innerHeight - rect.height - 8)}px`;
}

async function closeHistoryContextMenu(immediate = false) {
  const menu = $(".history-context-menu");
  historyContextTarget = null;
  if (!menu) return;
  if (!immediate) await animatePopupExit(menu);
  menu.remove();
}

async function deleteHistoryChatById(chatId) {
  const targetId = String(chatId || "");
  const chat = state.chats.find(item => String(item.id) === targetId);
  if (!chat) return;
  const requestIds = Object.entries(state.running)
    .filter(([, run]) => String(run?.chatId || "") === targetId)
    .map(([requestId]) => requestId);
  await Promise.all(requestIds.map(requestId => window.askManyApi.abort(requestId).catch(() => null)));
  for (const requestId of requestIds) delete state.running[requestId];

  state.chats = state.chats.filter(item => String(item.id) !== targetId);
  if (String(state.activeChatId || "") === targetId) {
    const nextChat = state.chats[0] || null;
    state.activeChatId = nextChat?.id || null;
    state.selectedHistoryFolderId = nextChat?.folderId || "";
    state.draft = "";
    state.attachments = [];
    state.mentionOpen = false;
    state.continueComposerModelId = "";
    state.continueDrafts = {};
    state.hiddenPanelOpen = false;
    state.centerComposerOpen = false;
    stageTitleRenameChatId = "";
  }
  if (historyRenameTarget?.type === "chat" && historyRenameTarget.id === targetId) historyRenameTarget = null;
  save();
  render();
  toast("对话已删除");
}

function deleteHistoryFolderById(folderId) {
  const targetId = String(folderId || "");
  const folder = state.historyFolders.find(item => item.id === targetId);
  if (!folder) return;
  for (const chat of state.chats) {
    if (chat.folderId === targetId) chat.folderId = "";
  }
  state.historyFolders = state.historyFolders.filter(item => item.id !== targetId);
  if (state.selectedHistoryFolderId === targetId) state.selectedHistoryFolderId = "";
  if (historyRenameTarget?.type === "folder" && historyRenameTarget.id === targetId) historyRenameTarget = null;
  save();
  render();
  toast("文件夹已删除，对话已移到未归档");
}

function deleteHistoryContextTarget(type, id) {
  closeHistoryContextMenu(true);
  if (type === "folder") return deleteHistoryFolderById(id);
  return deleteHistoryChatById(id);
}

function startHistoryRename(type, id) {
  const exists = type === "folder"
    ? state.historyFolders.some(folder => folder.id === id)
    : state.chats.some(chat => String(chat.id) === String(id));
  if (!exists) return;
  historyRenameTarget = { type, id: String(id) };
  refreshHistoryList(true);
}

function finishHistoryRename(input, commit = true) {
  if (!historyRenameTarget || !input) return;
  const target = historyRenameTarget;
  const matches = input.dataset.historyRenameType === target.type && String(input.dataset.id) === target.id;
  if (!matches) return;
  const value = String(input.value || "").trim().slice(0, 60);
  historyRenameTarget = null;
  if (commit && value) {
    if (target.type === "folder") {
      const folder = state.historyFolders.find(item => item.id === target.id);
      if (folder) folder.name = value;
    } else {
      const chat = state.chats.find(item => String(item.id) === target.id);
      if (chat) chat.title = value;
    }
    save();
  }
  render();
}

function toggleHistoryFolder(id) {
  const folder = state.historyFolders.find(item => item.id === id);
  if (!folder) return;
  folder.collapsed = !folder.collapsed;
  save();
  refreshHistoryList();
}

function toggleHistoryCollapsed() {
  state.historyCollapsed = !state.historyCollapsed;
  save();
  const block = $(".history-block");
  block?.classList.toggle("collapsed", state.historyCollapsed);
  $(".history-toggle")?.setAttribute("aria-expanded", String(!state.historyCollapsed));
}

function modelManagerHtml(compact) {
  const selected = selectedProviderKey();
  return `
    <div class="provider-manager ${compact ? "compact" : ""}">
      <aside class="provider-list no-select">
        <label class="provider-search">
          <span>⌕</span>
          <input data-role="provider-search" value="${esc(state.providerSearch)}" placeholder="搜索模型平台..." />
          <button data-act="clear-provider-search" title="清空">⌫</button>
        </label>
        <div class="provider-scroll">
          ${providerListHtml()}
        </div>
        <div class="provider-list-footer">${providerListFooterHtml()}</div>
      </aside>
      <section class="provider-detail">
        ${providerDetailHtml(selected)}
      </section>
      ${providerDeleteConfirmHtml()}
    </div>`;
}

function providerListFooterHtml() {
  return `
    <button class="provider-add" data-act="select-provider" data-provider="custom">+ 添加</button>
    ${state.hiddenProviders.length ? `<button class="provider-restore-all" data-act="restore-deleted-providers" title="恢复全部已删除提供商">恢复已删除 ${state.hiddenProviders.length}</button>` : ""}`;
}

function refreshProviderListFooter() {
  const footer = $(".provider-list-footer");
  if (footer) footer.innerHTML = providerListFooterHtml();
}

function providerOptions(selected, includeCustom = true) {
  return Object.entries(providerTemplates)
    .filter(([provider]) => !state.hiddenProviders.includes(provider) && (includeCustom || provider !== "custom"))
    .map(([provider, template]) => `<option value="${provider}" ${selected === provider ? "selected" : ""}>${esc(template.label)}</option>`)
    .join("");
}

function providerOrder() {
  const first = [
    "deepseek",
    "githubmodels",
    "dmxapi",
    "zeroone",
    "zhipu",
    "grok",
    "kimi",
    "baichuan",
    "qwen",
    "stepfun",
    "volcengine",
    "minimax",
    "openrouter",
    "groq",
    "modelscope",
    "cherryin",
    "siliconcloud",
    "o3",
    "aihubmix",
    "ocoolai",
    "qianfan",
    "ollama",
    "aionly",
    "anthropic",
    "openai",
    "gemini"
  ];
  const rest = Object.keys(providerTemplates).filter(provider => !first.includes(provider) && provider !== "custom");
  return [...first.filter(provider => providerTemplates[provider]), ...rest, "custom"];
}

function selectedProviderKey() {
  if (providerTemplates[state.selectedProvider] && !state.hiddenProviders.includes(state.selectedProvider)) return state.selectedProvider;
  return providerOrder().find(provider => !state.hiddenProviders.includes(provider) && providerTemplates[provider]) || "custom";
}

function providerListHtml() {
  const keyword = state.providerSearch.trim().toLowerCase();
  const orderedProviders = providerOrder();
  const items = orderedProviders
    .filter(provider => {
      if (provider === "custom") return true;
      if (state.hiddenProviders.includes(provider)) return false;
      const template = providerTemplates[provider];
      const haystack = `${template.label} ${provider} ${template.note}`.toLowerCase();
      return !keyword || haystack.includes(keyword);
    })
    .sort((left, right) => {
      if (left === "custom") return 1;
      if (right === "custom") return -1;
      const enabledDifference = Number(providerIsEnabled(right)) - Number(providerIsEnabled(left));
      return enabledDifference || orderedProviders.indexOf(left) - orderedProviders.indexOf(right);
    });

  return items.map(provider => {
    const template = providerTemplates[provider];
    const active = providerIsEnabled(provider);
    return `
      <div class="provider-row ${state.selectedProvider === provider ? "active" : ""}" data-provider-row="${esc(provider)}">
        <button class="provider-select" data-act="select-provider" data-provider="${esc(provider)}">
          ${providerIconHtml(provider)}
          <span>${esc(template.label)}</span>
        </button>
        ${provider !== "custom" ? `<button class="provider-remove" data-act="request-delete-provider" data-provider="${esc(provider)}" title="删除 ${esc(template.label)}" aria-label="删除 ${esc(template.label)}">×</button>` : `<span class="provider-remove-spacer"></span>`}
        ${provider !== "custom" ? `<em class="${active ? "on" : ""}">${active ? "开" : "关"}</em>` : ""}
      </div>`;
  }).join("");
}

function refreshProviderList() {
  const list = $(".provider-scroll");
  if (!list) return;
  const scrollTop = list.scrollTop;
  list.innerHTML = providerListHtml();
  list.scrollTop = scrollTop;
}

function refreshProviderDetail(resetScroll = false) {
  const detail = $(".provider-detail");
  if (!detail) return;
  const scrollTop = resetScroll ? 0 : detail.scrollTop;
  detail.innerHTML = providerDetailHtml(selectedProviderKey());
  bindProviderControls(detail);
  detail.scrollTop = scrollTop;
}

function refreshProviderManager({ resetDetailScroll = false, refreshPicker = false } = {}) {
  refreshProviderList();
  refreshProviderListFooter();
  refreshProviderDetail(resetDetailScroll);
  const modelCount = enabledModels().length;
  const navCount = $(".model-entry b");
  if (navCount) navCount.textContent = modelCount;
  if (refreshPicker) refreshModelPicker();
  refreshProviderDeleteConfirm();
}

function selectProvider(provider) {
  const nextProvider = providerTemplates[provider] && !state.hiddenProviders.includes(provider) ? provider : selectedProviderKey();
  state.selectedProvider = nextProvider;
  state.openModelMenuId = "";
  save();
  $$("[data-provider-row]").forEach(row => row.classList.toggle("active", row.dataset.providerRow === nextProvider));
  if (providerSwitchFrame) cancelAnimationFrame(providerSwitchFrame);
  providerSwitchFrame = requestAnimationFrame(() => {
    providerSwitchFrame = null;
    refreshProviderDetail(true);
  });
}

function clearProviderSearch() {
  state.providerSearch = "";
  const input = $("[data-role='provider-search']");
  if (input) input.value = "";
  save();
  refreshProviderList();
}

function providerDeleteConfirmHtml() {
  const provider = state.providerDeleteCandidate;
  const template = providerTemplates[provider];
  if (!template || provider === "custom") return "";
  return `
    <div class="provider-confirm-layer">
      <section class="provider-confirm" role="dialog" aria-modal="true" aria-label="确认删除模型提供商">
        ${providerIconHtml(provider, "large")}
        <b>删除 ${esc(template.label)}？</b>
        <p>相关模型会从工作台移除，API 配置也会被清除。之后仍可从列表底部恢复该提供商。</p>
        <div>
          <button data-act="cancel-delete-provider">否</button>
          <button class="confirm-danger" data-act="confirm-delete-provider" data-provider="${esc(provider)}">是，删除</button>
        </div>
      </section>
    </div>`;
}

function refreshProviderDeleteConfirm() {
  $(".provider-confirm-layer")?.remove();
  if (!state.providerDeleteCandidate) return;
  const manager = $(".provider-manager");
  if (!manager) return;
  const template = document.createElement("template");
  template.innerHTML = providerDeleteConfirmHtml().trim();
  if (template.content.firstElementChild) manager.append(template.content.firstElementChild);
}

function requestDeleteProvider(provider) {
  if (!providerTemplates[provider] || provider === "custom") return;
  state.providerDeleteCandidate = provider;
  save();
  refreshProviderDeleteConfirm();
}

async function cancelDeleteProvider() {
  await animatePopupExit($(".provider-confirm-layer"));
  state.providerDeleteCandidate = "";
  save();
  refreshProviderDeleteConfirm();
}

async function confirmDeleteProvider(provider) {
  if (!providerTemplates[provider] || provider === "custom") return cancelDeleteProvider();
  await animatePopupExit($(".provider-confirm-layer"));
  const removed = state.models.filter(model => model.provider === provider);
  const removedIds = new Set(removed.map(model => model.id));
  const requests = Object.entries(state.running)
    .filter(([, run]) => removedIds.has(run.modelId) || removedIds.has(run.teacherModelId))
    .map(([requestId]) => requestId);
  await Promise.all(requests.map(requestId => window.askManyApi.abort(requestId).catch(() => null)));
  for (const requestId of requests) delete state.running[requestId];

  state.models = state.models.filter(model => model.provider !== provider);
  if (removedIds.has(state.answerModelId)) state.answerModelId = "";
  state.favorites = state.favorites.filter(item => item.provider !== provider);
  delete state.providerConfigs[provider];
  delete state.modelDrafts[provider];
  delete state.healthTests[provider];
  for (const id of removedIds) {
    delete state.layouts[id];
    delete state.continueDrafts[id];
  }
  for (const chat of state.chats) {
    chat.hiddenWindowIds = (chat.hiddenWindowIds || []).filter(id => !removedIds.has(id));
    chat.removedWindowIds = (chat.removedWindowIds || []).filter(id => !removedIds.has(id));
    for (const id of removedIds) delete chat.answers?.[id];
  }
  state.hiddenProviders = [...new Set([...state.hiddenProviders, provider])];
  state.providerDeleteCandidate = "";
  if (state.keyModalProvider === provider) state.keyModalProvider = "";
  if (state.modelPickerProvider === provider) state.modelPickerProvider = "";
  if (removedIds.has(state.continueComposerModelId)) state.continueComposerModelId = "";
  state.selectedProvider = selectedProviderKey();
  save();
  refreshProviderManager({ resetDetailScroll: true, refreshPicker: true });
  refreshTopPopoverControls();
  refreshWorkspace();
  const stageCount = $(".stage-top p");
  if (stageCount) stageCount.innerHTML = `<i></i>${enabledModels().length} 个模型已启用`;
  toast("提供商已删除");
}

function restoreDeletedProviders() {
  if (!state.hiddenProviders.length) return;
  state.hiddenProviders = [];
  save();
  refreshProviderManager({ resetDetailScroll: true });
  toast("已恢复提供商列表");
}

function refreshModelPicker() {
  const current = $(".model-picker-layer");
  if (!state.modelPickerProvider) return current?.remove();
  const template = document.createElement("template");
  template.innerHTML = modelPickerHtml().trim();
  const next = template.content.firstElementChild;
  if (current) current.replaceWith(next);
  else ($(".model-modal") || $(".setup-models"))?.append(next);
}

function providerIconHtml(provider, size = "") {
  const template = providerTemplates[provider] || providerTemplates.custom;
  const cls = `provider-avatar ${size}`;
  if (template.icon) {
    return `<span class="${cls} masked" style="--provider-mask:url(./assets/icons/${esc(template.icon)})"><i class="provider-glyph" aria-hidden="true"></i></span>`;
  }
  const initial = template.initial || template.label.slice(0, 2);
  return `<span class="${cls} fallback">${esc(initial)}</span>`;
}

function providerDetailHtml(provider) {
  const template = providerTemplates[provider] || providerTemplates.custom;
  const config = providerConfig(provider);
  const baseUrl = providerBaseUrl(provider);
  const apiKey = providerApiKey(provider);
  const active = providerIsEnabled(provider);
  const docButton = template.docUrl ? `<button class="link-btn" data-act="open-url" data-url="${esc(template.docUrl)}" title="打开文档">↗</button>` : "";

  return `
    <div class="provider-head no-select">
      <div class="provider-title">
        ${providerIconHtml(provider, "large")}
        <div>
          <h2>${esc(template.label)}</h2>
          <p>${esc(template.note || "")}</p>
        </div>
        ${docButton}
      </div>
      ${provider !== "custom" ? `
        <label class="switch big-switch" title="启用这个平台">
          <input data-provider-toggle="${esc(provider)}" type="checkbox" ${active ? "checked" : ""}>
          <span></span>
        </label>` : ""}
    </div>

    <section class="provider-field">
      <div class="field-label no-select">
        <b>API 密钥</b>
        <button class="tiny-icon" data-act="open-key-modal" data-provider="${esc(provider)}" title="API 密钥管理">⌘</button>
      </div>
      <div class="secret-row">
        <input data-provider-field="apiKey" data-provider="${esc(provider)}" type="password" value="${esc(apiKey)}" placeholder="${provider === "ollama" ? "本地 Ollama 不需要 API Key" : "粘贴 API Key"}">
      </div>
      ${state.serverMessage && state.serverProvider === provider && !state.modelPickerProvider ? `<p class="server-message">${esc(state.serverMessage)}</p>` : ""}
      ${provider !== "ollama" ? `<small>多个密钥可以用逗号分隔；发送时会使用当前平台保存的密钥。</small>` : `<small>本地 Ollama 默认不需要密钥。</small>`}
    </section>

    <section class="provider-field">
      <div class="field-label no-select">
        <b>API 地址</b>
        <button class="tiny-icon" data-act="reset-provider-base" data-provider="${esc(provider)}" title="恢复默认">↺</button>
      </div>
      <input data-provider-field="baseUrl" data-provider="${esc(provider)}" value="${esc(baseUrl)}" placeholder="https://example.com/v1">
      <small>预览：${esc(apiPreview(provider, baseUrl))}</small>
    </section>

    <section class="provider-models">
      <div class="models-head no-select">
        <b>已添加模型 <span>${providerModels(provider).length}</span></b>
        <div>
          <button class="icon-btn" data-act="health-test-provider-models" data-provider="${esc(provider)}" ${providerHealthTesting(provider) ? "disabled" : ""}>${providerHealthTesting(provider) ? "检测中..." : "检测模型健康"}</button>
          <button class="icon-btn" data-act="fetch-models" data-provider="${esc(provider)}" title="从服务器中获取">↻ 获取模型列表</button>
          <button class="icon-btn" data-act="add-manual-model" data-provider="${esc(provider)}" title="添加到列表">+</button>
        </div>
      </div>
      <label class="manual-model">
        <input data-role="model-draft" data-provider="${esc(provider)}" value="${esc(state.modelDrafts[provider] || "")}" placeholder="自定义模型名，点击 + 添加到列表">
      </label>
      <div class="model-box">
        ${providerModelGroupsHtml(provider)}
      </div>
    </section>`;
}

function providerConfig(provider) {
  state.providerConfigs[provider] ||= {};
  return state.providerConfigs[provider];
}

function providerBaseUrl(provider) {
  return providerConfig(provider).baseUrl ?? providerTemplates[provider]?.baseUrl ?? "";
}

function providerApiKey(provider) {
  return providerConfig(provider).apiKey ?? keyForProvider(provider) ?? "";
}

function editableProviderKeys(provider) {
  const raw = providerApiKey(provider);
  const keys = String(raw || "").split(",").map(key => key.trim()).filter(Boolean);
  if (providerConfig(provider).extraKeyRow || !keys.length) keys.push("");
  return keys;
}

function setProviderKeys(provider, keys) {
  const value = keys.map(key => key.trim()).filter(Boolean).join(",");
  const config = providerConfig(provider);
  config.apiKey = value;
  config.extraKeyRow = keys.some(key => !String(key || "").trim());
  for (const model of state.models.filter(item => item.provider === provider)) {
    model.apiKey = value;
  }
}

function providerActiveCount(provider) {
  return providerIsEnabled(provider) ? providerSelectedCount(provider) : 0;
}

function providerSelectedCount(provider) {
  return state.models.filter(model => model.provider === provider && model.enabled).length;
}

function providerIsEnabled(provider) {
  if (provider === "custom") return true;
  const value = providerConfig(provider).enabled;
  return typeof value === "boolean" ? value : providerSelectedCount(provider) > 0;
}

function apiPreview(provider, baseUrl) {
  const url = String(baseUrl || "").replace(/\/+$/, "");
  if (!url) return "请先填写 API 地址";
  if (provider === "ollama") return `${url}/api/chat`;
  if (provider === "gemini") return `${url}/models/{model}:streamGenerateContent`;
  if (provider === "anthropic") return `${url}/messages`;
  if (provider === "openai") return `${url}/responses`;
  return `${url}/chat/completions`;
}

function providerModels(provider) {
  const models = [...new Set(state.models
    .filter(item => item.provider === provider)
    .map(item => item.model)
    .filter(Boolean))];
  return models.sort((left, right) => {
    const leftEnabled = state.models.some(item => item.provider === provider && item.model === left && item.enabled);
    const rightEnabled = state.models.some(item => item.provider === provider && item.model === right && item.enabled);
    return Number(rightEnabled) - Number(leftEnabled);
  });
}

function providerModelGroupsHtml(provider) {
  const models = providerModels(provider);
  if (!models.length) return `<p class="empty-note">尚未添加模型。点击“获取模型列表”实时读取，或手动输入模型名。</p>`;

  const activeModels = models.filter(model => state.models.some(item => item.provider === provider && item.model === model && item.enabled));
  const inactiveModels = models.filter(model => !activeModels.includes(model));
  const groups = new Map();
  for (const model of inactiveModels) {
    const family = modelFamilyName(model);
    if (!groups.has(family)) groups.set(family, []);
    groups.get(family).push(model);
  }

  const entries = activeModels.length ? [["已开启", activeModels], ...groups.entries()] : [...groups.entries()];
  return entries.map(([family, groupModels]) => {
    const key = `${provider}::${family}`;
    const collapsed = Boolean(state.modelFamilyCollapsed[key]);
    return `
      <section class="model-family ${collapsed ? "collapsed" : ""}">
        <button class="family-title" data-act="toggle-model-family" data-provider="${esc(provider)}" data-family="${esc(family)}">
          <span>${collapsed ? "›" : "⌄"}</span><b>${esc(family)}</b>
        </button>
        <div class="family-body">
          ${groupModels.map(model => modelRowHtml(provider, model)).join("")}
        </div>
      </section>`;
  }).join("");
}

function modelFamilyName(model) {
  const value = String(model || "");
  if (value.includes("/")) return value.split("/")[0];
  if (value.includes(":")) return value.split(":")[0];
  const match = /^([a-zA-Z]+[-_ ]?[a-zA-Z0-9]+?)(?:[-_:]\d|[-_:]v?\d|$)/.exec(value);
  return match?.[1] || value.split("-").slice(0, 2).join("-") || "models";
}

function modelRowHtml(provider, modelName) {
  const template = providerTemplates[provider] || providerTemplates.custom;
  const model = state.models.find(item => item.provider === provider && item.model === modelName);
  const active = Boolean(model?.enabled);
  const favorite = isFavorite({ provider, model: modelName });
  const thinking = model?.thinking ?? provider !== "ollama";
  const health = modelHealth(provider, modelName);
  return `
    <article class="model-row ${active ? "enabled" : ""}" data-model-row data-provider="${esc(provider)}" data-model="${esc(modelName)}">
      ${providerIconHtml(provider)}
      <div class="model-name-stack">
        <b>${esc(modelName)}</b>
        ${modelHealthHtml(health)}
      </div>
      <div class="model-row-actions no-select">
        <button class="${thinking ? "dot active" : "dot"}" data-act="toggle-model-thinking" data-provider="${esc(provider)}" data-model="${esc(modelName)}" title="深度思考">深</button>
        <button class="${favorite ? "dot active warm" : "dot"}" data-act="toggle-favorite" data-provider="${esc(provider)}" data-model="${esc(modelName)}" data-label="${esc(template.label)}" data-base-url="${esc(providerBaseUrl(provider))}" title="常用">★</button>
        <button class="dot" data-act="toggle-provider-model" data-provider="${esc(provider)}" data-model="${esc(modelName)}" title="${active ? "隐藏此模型" : "添加到列表"}">${active ? "−" : "+"}</button>
      </div>
    </article>`;
}

function modelPickerHtml() {
  const provider = state.modelPickerProvider;
  if (!provider) return "";
  const template = providerTemplates[provider] || providerTemplates.custom;
  const fetched = state.serverModels.filter(item => item.provider === provider);
  const countText = state.fetchingModels ? "正在获取模型..." : `已获取 ${fetched.length} 个模型`;
  const healthTesting = fetchedModelsHealthTesting(provider);

  return `
    <div class="model-picker-layer" data-act="close-model-picker">
      <section class="model-picker" data-model-picker>
        <header class="no-select">
          <div>
            ${providerIconHtml(provider, "large")}
            <span><b>${esc(template.label)} 模型列表</b><small>${esc(countText)}</small></span>
          </div>
          <button data-act="close-model-picker" title="关闭">×</button>
        </header>
        <div class="picker-status ${state.fetchingModels ? "loading" : ""}">
          ${state.fetchingModels
            ? `<i></i><span class="picker-status-message">正在向服务商实时请求模型列表</span>`
            : `<span class="picker-status-message">${esc(state.serverMessage)}</span>
               ${fetched.length ? `<button class="picker-health-button" data-act="health-test-fetched-models" data-provider="${esc(provider)}" ${healthTesting ? "disabled" : ""}>${healthTesting ? "检测中..." : "检测模型健康"}</button>` : ""}`}
        </div>
        <div class="picker-models">
          ${state.fetchingModels ? "" : fetchedModelGroupsHtml(provider)}
        </div>
      </section>
    </div>`;
}

function fetchedModelGroupsHtml(provider) {
  const models = state.serverModels
    .filter(item => item.provider === provider)
    .map(item => item.model);
  if (!models.length) return `<p class="picker-empty">没有读取到模型。该平台可能不提供模型列表接口，你仍可返回后手动添加模型名。</p>`;

  const sortedModels = [...new Set(models)].sort((left, right) => modelHealthSortRank(provider, left) - modelHealthSortRank(provider, right));
  const healthyModels = sortedModels.filter(model => modelHealth(provider, model)?.status === "healthy");
  const remainingModels = sortedModels.filter(model => !healthyModels.includes(model));
  const addedModels = remainingModels.filter(model => state.models.some(item => item.provider === provider && item.model === model));
  const availableModels = remainingModels.filter(model => !addedModels.includes(model));
  const groups = new Map();
  for (const model of availableModels) {
    const family = modelFamilyName(model);
    if (!groups.has(family)) groups.set(family, []);
    groups.get(family).push(model);
  }

  const entries = [
    ...(healthyModels.length ? [["健康模型", healthyModels]] : []),
    ...(addedModels.length ? [["已添加", addedModels]] : []),
    ...groups.entries()
  ];
  return entries.map(([family, groupModels]) => `
    <section class="picker-family">
      <div class="picker-family-title"><span>⌄</span><b>${esc(family)}</b></div>
      ${groupModels.map(model => pickerModelRowHtml(provider, model)).join("")}
    </section>`).join("");
}

function pickerModelRowHtml(provider, modelName) {
  const template = providerTemplates[provider] || providerTemplates.custom;
  const model = state.models.find(item => item.provider === provider && item.model === modelName);
  const added = Boolean(model);
  const thinking = model?.thinking ?? provider !== "ollama";
  const favorite = isFavorite({ provider, model: modelName });
  const health = modelHealth(provider, modelName);
  return `
    <article class="picker-model-row ${added ? "added" : ""}" ${added ? `data-model-row data-provider="${esc(provider)}" data-model="${esc(modelName)}"` : ""}>
      ${providerIconHtml(provider)}
      <div class="model-name-stack">
        <b>${esc(modelName)}</b>
        ${modelHealthHtml(health)}
      </div>
      <div class="model-row-actions no-select">
        <button class="${thinking ? "dot active" : "dot"}" data-act="toggle-model-thinking" data-provider="${esc(provider)}" data-model="${esc(modelName)}" title="深度思考">深</button>
        <button class="${favorite ? "dot active warm" : "dot"}" data-act="toggle-favorite" data-provider="${esc(provider)}" data-model="${esc(modelName)}" data-label="${esc(template.label)}" data-base-url="${esc(providerBaseUrl(provider))}" title="常用">★</button>
        <button class="dot picker-add" data-act="toggle-picker-model" data-provider="${esc(provider)}" data-model="${esc(modelName)}" title="${added ? "从已添加模型中隐藏" : "添加模型"}">${added ? "−" : "+"}</button>
      </div>
    </article>`;
}

function modelHealthKey(provider, modelName) {
  return `${provider}::${modelName}`;
}

function modelHealth(provider, modelName) {
  return state.healthTests[modelHealthKey(provider, modelName)] || null;
}

function modelHealthSortRank(provider, modelName) {
  const status = modelHealth(provider, modelName)?.status;
  if (status === "healthy") return 0;
  if (status === "testing") return 1;
  if (!status) return 2;
  return 3;
}

function modelHealthHtml(health) {
  if (!health) return "";
  if (health.status === "testing") return `<small class="health-status testing">检测中</small>`;
  if (health.status === "healthy") return `<small class="health-status healthy">健康 · ${health.seconds.toFixed(2)} 秒</small>`;
  return `<small class="health-status unhealthy" title="${esc(health.error || "检测失败")}">失败 · ${Number(health.seconds || 0).toFixed(2)} 秒</small>`;
}

function providerHealthTesting(provider) {
  return providerHealthTargets(provider).some(modelName => modelHealth(provider, modelName)?.status === "testing");
}

function fetchedHealthTargets(provider) {
  return [...new Set(state.serverModels
    .filter(item => item.provider === provider && item.model)
    .map(item => item.model))];
}

function fetchedModelsHealthTesting(provider) {
  return fetchedHealthTargets(provider).some(modelName => modelHealth(provider, modelName)?.status === "testing");
}

function providerHealthTargets(provider) {
  const selected = state.models
    .filter(model => model.provider === provider && model.enabled && model.model)
    .map(model => model.model);
  return [...new Set(selected.length ? selected : providerModels(provider))];
}

async function runModelHealth(provider, modelName) {
  const key = modelHealthKey(provider, modelName);
  const existing = state.models.find(item => item.provider === provider && item.model === modelName);
  const template = providerTemplates[provider] || providerTemplates.custom;
  const model = existing || {
    id: uid(),
    provider,
    label: template.label,
    model: modelName,
    baseUrl: providerBaseUrl(provider),
    apiKey: providerApiKey(provider),
    thinking: false,
    enabled: false
  };

  let result;
  try {
    result = await window.askManyApi.healthTest({
      model: {
        ...model,
        baseUrl: providerBaseUrl(provider) || model.baseUrl,
        apiKey: providerApiKey(provider) || model.apiKey,
        thinking: false
      }
    });
  } catch (error) {
    result = { ok: false, seconds: 0, error: error.message || String(error) };
  }
  state.healthTests[key] = result?.ok
    ? { status: "healthy", seconds: Number(result.seconds || 0) }
    : { status: "unhealthy", seconds: Number(result?.seconds || 0), error: result?.error || "检测失败" };
  return state.healthTests[key];
}

async function testProviderModelsHealth(provider) {
  const models = providerHealthTargets(provider);
  if (!models.length) return toast("请先获取或添加模型");
  if (providerHealthTesting(provider)) return;

  for (const modelName of models) {
    state.healthTests[modelHealthKey(provider, modelName)] = { status: "testing", seconds: 0 };
  }
  refreshProviderManager({ refreshPicker: Boolean(state.modelPickerProvider) });

  for (const modelName of models) {
    await runModelHealth(provider, modelName);
  }

  const healthy = models.filter(modelName => modelHealth(provider, modelName)?.status === "healthy").length;
  save();
  refreshProviderManager({ refreshPicker: Boolean(state.modelPickerProvider) });
  toast(`健康 ${healthy} / ${models.length}`);
}

async function testFetchedModelsHealth(provider) {
  const models = fetchedHealthTargets(provider);
  if (!models.length) return toast("请先获取模型列表");
  if (fetchedModelsHealthTesting(provider)) return;

  for (const modelName of models) {
    state.healthTests[modelHealthKey(provider, modelName)] = { status: "testing", seconds: 0 };
  }
  refreshModelPicker();

  let cursor = 0;
  let completed = 0;
  const worker = async () => {
    while (cursor < models.length) {
      const modelName = models[cursor];
      cursor += 1;
      await runModelHealth(provider, modelName);
      completed += 1;
      const progress = $(".picker-health-button");
      if (progress && state.modelPickerProvider === provider) {
        progress.textContent = `检测中 ${completed}/${models.length}`;
      }
    }
  };
  const concurrency = Math.min(3, models.length);
  await Promise.all(Array.from({ length: concurrency }, worker));

  const healthy = models.filter(modelName => modelHealth(provider, modelName)?.status === "healthy").length;
  save();
  refreshModelPicker();
  toast(`健康 ${healthy} / ${models.length}，健康模型已置顶`);
}

function keyManagerHtml(provider) {
  if (!provider) return "";
  const template = providerTemplates[provider] || providerTemplates.custom;
  const keys = editableProviderKeys(provider);
  return `
    <div class="key-layer" data-act="close-key-modal">
      <section class="key-modal" data-key-modal>
        <header class="no-select">
          <b>${esc(template.label)} API 密钥管理</b>
          <button data-act="close-key-modal" title="关闭">×</button>
        </header>
        <div class="key-list">
          ${keys.map((key, index) => `
            <div class="key-row">
              <input data-key-value data-provider="${esc(provider)}" data-index="${index}" type="password" value="${esc(key)}" placeholder="粘贴 API Key">
              <button title="深度思考默认开启">⌁</button>
              <button title="编辑">⌕</button>
              <button data-act="hide-provider-key" data-provider="${esc(provider)}" data-index="${index}" title="隐藏此密钥">−</button>
            </div>`).join("")}
        </div>
        <div class="key-bottom no-select">
          <small>多个密钥使用逗号分隔</small>
          <button class="primary" data-act="add-provider-key" data-provider="${esc(provider)}">+ 添加</button>
        </div>
      </section>
    </div>`;
}

function refreshKeyModal() {
  const current = $(".key-layer");
  if (!state.keyModalProvider) return current?.remove();
  const template = document.createElement("template");
  template.innerHTML = keyManagerHtml(state.keyModalProvider).trim();
  const next = template.content.firstElementChild;
  if (current) current.replaceWith(next);
  else ($(".model-modal") || $(".setup-models"))?.append(next);
  bindProviderControls(next);
}

async function closeKeyModal() {
  if (!state.keyModalProvider) return;
  await animatePopupExit($(".key-layer"));
  state.keyModalProvider = "";
  save();
  refreshKeyModal();
}

function centerInput(modelCount = enabledModels().length) {
  const files = state.attachments.map(file => `<span>${esc(file.name)}</span>`).join("");
  const chat = currentChat();
  const hasChat = Boolean(chat);
  const synthesis = latestAnswerTurn(chat?.synthesis);
  const showAnswer = Boolean(synthesis && !state.centerComposerOpen);

  if (showAnswer) {
    const running = isModelRunning(chat.id, synthesisWindowId);
    const teacher = state.models.find(model => model.id === synthesis.teacherModelId);
    const status = synthesis.status || "等待其他模型";
    const thinkingVisible = answerThinkingVisible(teacher, synthesis, running);
    return `
      <article class="node center answer synthesis-answer center-synthesis ${running ? "is-running" : ""}"
        data-id="${synthesisWindowId}" data-drag-id="center" style="${layoutStyle("center", 0, true, modelCount)}">
        <header data-drag-handle class="no-select">
          <b class="center-answer-title">综合答案</b>
          ${tokenUsageHtml(synthesis)}
          ${answerModelControlsHtml()}
          <div class="node-head-tools">
            <small class="status-pill ${answerStatusClass(status, running)}" data-answer-status>${chat.synthesis?.turns?.length > 1 ? `第 ${chat.synthesis.turns.length} 轮 · ` : ""}${esc(status)}</small>
            <button class="node-hide" data-act="hide-workspace-window" data-id="center" title="隐藏窗口">隐藏</button>
          </div>
        </header>
        <details data-answer-thinking-wrap ${thinkingVisible ? "" : "hidden"}>
          <summary><span data-answer-thinking-label>${answerThinkingLabel(synthesis, running)}</span><i></i></summary>
          <div class="md thinking can-select" data-answer-thinking>${synthesis.thinking ? renderMarkdown(synthesis.thinking) : ""}</div>
        </details>
        <div class="md can-select center-answer-body" data-answer-body>${synthesis.text ? renderMarkdown(synthesis.text) : ""}</div>
        <footer class="no-select" data-answer-footer>${synthesisFooterHtml(synthesis, running)}</footer>
        ${resizeHandlesHtml()}
      </article>`;
  }

  return `
    <article class="node center drop-target" data-drag-id="center" style="${layoutStyle("center", 0, true, modelCount)}">
      <header data-drag-handle class="no-select">
        <b>问题</b>
        <div class="center-window-tools">
          ${hasChat ? `<button class="node-hide" data-act="hide-workspace-window" data-id="center" title="隐藏窗口">隐藏</button>` : ""}
          <span class="drag-grip" title="拖动窗口">⠿</span>
        </div>
        <div class="node-head-tools center-question-tools">
          ${answerModelControlsHtml()}
          <span class="center-read-tokens" data-center-read-tokens><b>输入</b><em>${formatTokenCount(centerReadTokenCount())}</em></span>
          ${webSearchToggleHtml()}
        </div>
      </header>
      <textarea id="draft" placeholder="在这里输入问题，Enter 发送，Shift + Enter 换行">${esc(state.draft)}</textarea>
      ${mentionMenuHtml()}
      <div class="files">${files}</div>
      <footer class="no-select">
        <button class="mention-trigger" data-act="toggle-mention-menu" title="选择回答模型" aria-label="选择回答模型">@</button>
        <button data-act="pick-file">上传文件</button>
        <button class="danger-soft" data-act="stop-all" ${Object.keys(state.running).length ? "" : "disabled"}>停止</button>
        ${hasChat ? `<button class="secondary-action" data-act="continue-all">继续全部</button>` : `<button class="primary" data-act="send">发送</button>`}
      </footer>
      ${resizeHandlesHtml()}
    </article>`;
}

function centerReadTokenCount() {
  const draft = String(state.draft || "").trim();
  if (draft || state.attachments.length) {
    const attachmentText = state.attachments.map(file => `${file.name}\n${file.text || ""}`).join("\n\n");
    return estimateTokenCount([draft, attachmentText].filter(Boolean).join("\n\n"));
  }
  const chat = currentChat();
  if (!chat) return 0;
  const reads = Object.values(chat.answers || {})
    .map(record => normalizeTurnUsage(latestAnswerTurn(record) || {}).read)
    .filter(Number.isFinite);
  return reads.length ? Math.max(...reads) : estimateTokenCount(chat.prompt || "");
}

function syncCenterReadTokens() {
  const meter = $("[data-center-read-tokens]");
  if (!meter) return;
  const value = $("em", meter);
  if (value) value.textContent = formatTokenCount(centerReadTokenCount());
}

function webSearchToggleHtml() {
  const active = Boolean(state.settings.webSearch);
  const source = webSearchSourceLabel();
  return `
    <button class="web-search-toggle ${active ? "active" : ""}" data-act="toggle-web-search"
      aria-pressed="${active}" title="联网搜索：${esc(source)}">
      <i class="web-search-icon" aria-hidden="true"></i><span>联网</span>
    </button>`;
}

function webSearchSourceLabel() {
  return { both: "双搜", baidu: "百度", bing: "必应" }[state.settings.searchProvider] || "双搜";
}

function mentionTokenForModel(model) {
  return `@${model.label}:${model.model}`;
}

function mentionMenuHtml() {
  const models = enabledModels();
  return `
    <section class="mention-menu ${state.mentionOpen ? "open" : ""}" data-mention-menu>
      <header><b>选择回答模型</b><span>可多选</span></header>
      <div class="mention-options">
        <button class="mention-option" data-act="insert-mention" data-token="@全部" data-search="全部 all">
          <span class="mention-at">@</span><span><b>全部</b><small>所有已启用模型</small></span>
        </button>
        ${models.map(model => `
          <button class="mention-option" data-act="insert-mention" data-token="${esc(mentionTokenForModel(model))}" data-search="${esc(`${model.label} ${model.model}`.toLowerCase())}">
            ${providerIconHtml(model.provider)}
            <span><b>${esc(model.label)}</b><small>${esc(model.model)}</small></span>
          </button>`).join("")}
        ${models.length ? "" : `<p>请先开启并添加模型</p>`}
      </div>
    </section>`;
}

function setMentionMenu(open, query = "") {
  mentionMotionVersion += 1;
  state.mentionOpen = Boolean(open);
  const menu = $("[data-mention-menu]");
  if (open && menu?.dataset.popupClosing) menu.getAnimations().forEach(animation => animation.cancel());
  menu?.classList.toggle("open", state.mentionOpen);
  if (!menu) return;
  const normalized = String(query || "").toLowerCase();
  const options = $$(".mention-option", menu);
  for (const option of options) {
    option.hidden = Boolean(normalized) && !String(option.dataset.search || "").includes(normalized);
    option.classList.remove("keyboard-active");
  }
  options.find(option => !option.hidden && !option.disabled)?.classList.add("keyboard-active");
}

async function closeMentionMenu() {
  const menu = $("[data-mention-menu]");
  if (!state.mentionOpen || !menu?.classList.contains("open")) return;
  const version = ++mentionMotionVersion;
  state.mentionOpen = false;
  await animatePopupExit(menu);
  if (version !== mentionMotionVersion) return;
  menu.classList.remove("open");
}

function updateMentionMenuFromDraft(input) {
  const beforeCaret = input.value.slice(0, input.selectionStart ?? input.value.length);
  const match = /@([^\s@]*)$/.exec(beforeCaret);
  if (match) return setMentionMenu(true, match[1]);
  if (state.mentionOpen && document.activeElement === input) closeMentionMenu();
}

function moveMentionSelection(direction) {
  const menu = $("[data-mention-menu]");
  const options = menu ? $$(".mention-option:not([hidden])", menu).filter(option => !option.disabled) : [];
  if (!options.length) return;
  const current = options.findIndex(option => option.classList.contains("keyboard-active"));
  const next = current < 0 ? 0 : (current + direction + options.length) % options.length;
  options.forEach((option, index) => option.classList.toggle("keyboard-active", index === next));
  options[next].scrollIntoView({ block: "nearest" });
}

function insertMention(button) {
  const input = $("#draft");
  if (!input) return;
  const token = button.dataset.token || "@全部";
  const start = input.selectionStart ?? input.value.length;
  const end = input.selectionEnd ?? start;
  const before = input.value.slice(0, start);
  const currentMention = /@[^\s@]*$/.exec(before);
  const replaceStart = currentMention ? currentMention.index : start;
  const prefix = replaceStart > 0 && !/\s$/.test(input.value.slice(0, replaceStart)) ? " " : "";
  const insertion = `${prefix}${token} `;
  input.value = input.value.slice(0, replaceStart) + insertion + input.value.slice(end);
  state.draft = input.value;
  closeMentionMenu();
  save();
  const caret = replaceStart + insertion.length;
  input.focus();
  input.setSelectionRange(caret, caret);
}

function resolveMentionRouting(rawText, models) {
  let prompt = String(rawText || "");
  const selected = new Set();
  let explicit = false;

  if (prompt.includes("@全部")) {
    explicit = true;
    models.forEach(model => selected.add(model.id));
    prompt = prompt.split("@全部").join(" ");
  }

  const exactTokens = models
    .map(model => [model, mentionTokenForModel(model)])
    .sort((left, right) => right[1].length - left[1].length);
  for (const [model, token] of exactTokens) {
    if (!prompt.includes(token)) continue;
    explicit = true;
    selected.add(model.id);
    prompt = prompt.split(token).join(" ");
  }

  const labels = [...new Set(models.map(model => model.label))].sort((left, right) => right.length - left.length);
  for (const label of labels) {
    const token = `@${label}`;
    if (!prompt.includes(token)) continue;
    explicit = true;
    models.filter(model => model.label === label).forEach(model => selected.add(model.id));
    prompt = prompt.split(token).join(" ");
  }

  return {
    prompt: prompt.replace(/[ \t]{2,}/g, " ").replace(/^\s+|\s+$/g, ""),
    models: explicit ? models.filter(model => selected.has(model.id)) : models
  };
}

function orbitWorkspaceHtml() {
  const models = visibleWorkspaceModels();
  const modelCount = models.length;
  const centerVisible = !hiddenWindowIds().includes("center") && !removedWindowIds().includes("center");
  const rows = modelCount > 8 ? 3 + Math.ceil((modelCount - 8) / 3) : 3;
  const extended = modelCount > 8;
  const height = extended ? Math.max(660, rows * 220) : "100%";
  const view = state.canvasView;
  return `
    <section class="orbit-scroll" data-canvas-viewport style="--canvas-grid-size:${30 * view.scale}px;--canvas-grid-x:${view.x}px;--canvas-grid-y:${view.y}px;">
      <section class="orbit ${extended ? "extended" : ""}" id="orbit" style="height:${height}${typeof height === "number" ? "px" : ""};transform:translate3d(${view.x}px,${view.y}px,0) scale(${view.scale});">
        ${orbitCards(models, modelCount)}
        ${centerVisible ? centerInput(modelCount) : ""}
      </section>
    </section>`;
}

function orbitCards(models, modelCount) {
  return models.map((model, index) => answerCard(model, index, modelCount)).join("");
}

function refreshWorkspace() {
  hideTokenUsagePopover();
  const current = $(".orbit-scroll");
  if (!current) return render();
  const template = document.createElement("template");
  template.innerHTML = orbitWorkspaceHtml().trim();
  const next = template.content.firstElementChild;
  current.replaceWith(next);
  bindWorkspaceControls(next);
  applyWindowOrder(next);
  renderMathContent();
  syncHiddenWindowButton();
}

function syncHiddenWindowButton() {
  const hiddenCount = currentChat()?.hiddenWindowIds?.length || 0;
  const hiddenButton = $("[data-act='open-hidden-windows']");
  if (hiddenButton) {
    hiddenButton.textContent = `已隐藏 ${hiddenCount}`;
    hiddenButton.disabled = !hiddenCount;
  }
}

function hiddenWindowIds() {
  return currentChat()?.hiddenWindowIds || [];
}

function removedWindowIds() {
  return currentChat()?.removedWindowIds || [];
}

function visibleWorkspaceModels() {
  const hidden = new Set(hiddenWindowIds());
  const removed = new Set(removedWindowIds());
  return enabledModels().filter(model => !hidden.has(model.id) && !removed.has(model.id));
}

function answerCard(model, index, modelCount) {
  const chat = currentChat();
  const record = chat?.answers?.[model.id];
  const answer = latestAnswerTurn(record);
  const status = answer?.status || (model.provider === "ollama" || model.apiKey ? "等待提问" : "缺少 API Key");
  const hasText = Boolean(answer?.text?.trim());
  const running = isModelRunning(chat?.id, model.id);
  const turnCount = record?.turns?.length || 0;
  const composerOpen = state.continueComposerModelId === model.id;
  const statusClass = answerStatusClass(status, running);
  const thinkingVisible = answerThinkingVisible(model, answer, running);

  return `
    <article class="node answer ${running ? "is-running" : ""} ${composerOpen ? "composing" : ""}" data-id="${model.id}" data-drag-id="${model.id}" style="${layoutStyle(model.id, index, false, modelCount)}">
      <header data-drag-handle class="no-select">
        <div class="answer-identity" data-copy-model-name="${esc(model.model)}" title="双击复制模型号">
          ${providerIconHtml(model.provider, "card")}
          <div><b>${esc(model.label)}</b><span>${esc(model.model)}</span></div>
        </div>
        ${tokenUsageHtml(answer)}
        <div class="node-head-tools">
          <small class="status-pill ${statusClass}" data-answer-status>${turnCount > 1 ? `第 ${turnCount} 轮 · ` : ""}${esc(status)}</small>
          <button class="node-hide" data-act="hide-workspace-window" data-id="${esc(model.id)}" title="隐藏窗口">隐藏</button>
        </div>
      </header>
      <details data-answer-thinking-wrap ${thinkingVisible ? "" : "hidden"}>
        <summary><span data-answer-thinking-label>${answerThinkingLabel(answer, running)}</span><i></i></summary>
        <div class="md thinking can-select" data-answer-thinking>${answer?.thinking ? renderMarkdown(answer.thinking) : ""}</div>
      </details>
      <div class="md can-select" data-answer-body>${hasText ? renderMarkdown(answer.text) : ""}</div>
      ${composerOpen ? modelContinueComposerHtml(model.id) : ""}
      <footer class="no-select" data-answer-footer>${answerFooterHtml(model.id, answer, record, running, false, composerOpen)}</footer>
      ${resizeHandlesHtml()}
    </article>`;
}

function tokenUsageHtml(answer) {
  const { usage, visible } = tokenUsageView(answer);
  return `
    <div class="token-usage" data-token-usage tabindex="0" aria-label="查看本地用量统计">
      <span data-token-main-label>${visible[0]}</span><b data-token-main-value>${formatTokenCount(visible[1])}</b>
      <section class="token-usage-popover" role="tooltip">
        <header><b>用量统计</b><small data-token-quality>本地统计</small></header>
        <dl>
          <div><dt>读取</dt><dd data-token-read>${formatTokenCount(usage.read)}</dd></div>
          <div><dt>思考</dt><dd data-token-think>${formatTokenCount(usage.think)}</dd></div>
          <div><dt>正文输出</dt><dd data-token-output>${formatTokenCount(usage.output)}</dd></div>
          <div class="token-total"><dt>合计输出</dt><dd data-token-total>${formatTokenCount(usage.total)}</dd></div>
        </dl>
      </section>
    </div>`;
}

function tokenUsageView(answer) {
  const usage = answer ? normalizeTurnUsage(answer) : { read: 0, think: 0, output: 0, total: 0, exact: false };
  const metric = state.settings.tokenMetric || "total";
  const visible = {
    read: ["读取", usage.read],
    think: ["思考", usage.think],
    output: ["输出", usage.output],
    total: ["合计", usage.total]
  }[metric] || ["合计", usage.total];
  return { usage, visible };
}

function updateTokenUsageElement(meter, answer) {
  if (!meter) return;
  const { usage, visible } = tokenUsageView(answer);
  const mainValues = [
    ["[data-token-main-label]", visible[0]],
    ["[data-token-main-value]", formatTokenCount(visible[1])]
  ];
  for (const [selector, text] of mainValues) {
    const target = $(selector, meter);
    if (target && target.textContent !== text) target.textContent = text;
  }
  applyTokenUsageDetails(meter, usage);
  if (tokenUsagePortalOwner === meter && tokenUsagePortal) applyTokenUsageDetails(tokenUsagePortal, usage);
}

function applyTokenUsageDetails(meter, usage) {
  const values = [
    ["[data-token-quality]", "本地统计"],
    ["[data-token-read]", formatTokenCount(usage.read)],
    ["[data-token-think]", formatTokenCount(usage.think)],
    ["[data-token-output]", formatTokenCount(usage.output)],
    ["[data-token-total]", formatTokenCount(usage.total)]
  ];
  for (const [selector, text] of values) {
    const target = $(selector, meter);
    if (target && target.textContent !== text) target.textContent = text;
  }
}

function bindTokenUsageMeter(meter) {
  if (!meter || meter.dataset.usageBound === "true") return;
  meter.dataset.usageBound = "true";
  meter.addEventListener("mouseenter", () => showTokenUsagePopover(meter));
  meter.addEventListener("click", () => showTokenUsagePopover(meter));
  meter.addEventListener("mouseleave", () => {
    if (document.activeElement !== meter) hideTokenUsagePopover(meter);
  });
  meter.addEventListener("focus", () => showTokenUsagePopover(meter));
  meter.addEventListener("blur", () => hideTokenUsagePopover(meter));
  meter.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      hideTokenUsagePopover(meter);
      meter.blur();
    }
  });
}

function showTokenUsagePopover(meter) {
  const source = $(".token-usage-popover", meter);
  if (!source) return;
  hideTokenUsagePopover();
  const popup = source.cloneNode(true);
  popup.classList.add("token-usage-floating");
  popup.removeAttribute("hidden");
  document.body.append(popup);
  const anchor = meter.getBoundingClientRect();
  const popupRect = popup.getBoundingClientRect();
  const margin = 10;
  const left = clamp(anchor.left + (anchor.width / 2) - (popupRect.width / 2), margin, window.innerWidth - popupRect.width - margin);
  let top = anchor.bottom + 8;
  if (top + popupRect.height > window.innerHeight - margin) top = anchor.top - popupRect.height - 8;
  popup.style.left = `${Math.round(left)}px`;
  popup.style.top = `${Math.round(Math.max(margin, top))}px`;
  tokenUsagePortal = popup;
  tokenUsagePortalOwner = meter;
}

function hideTokenUsagePopover(owner) {
  if (owner && tokenUsagePortalOwner !== owner) return;
  tokenUsagePortal?.remove();
  tokenUsagePortal = null;
  tokenUsagePortalOwner = null;
}

function scheduleTokenMeterVisibility(root = document) {
  if (tokenVisibilityFrame) cancelAnimationFrame(tokenVisibilityFrame);
  tokenVisibilityFrame = requestAnimationFrame(() => {
    tokenVisibilityFrame = null;
    syncTokenMeterVisibility(root);
    syncAnswerFooterScales(root);
  });
}

function syncTokenMeterVisibility(root = document) {
  const meters = root.matches?.("[data-token-usage]") ? [root] : $$("[data-token-usage]", root);
  for (const meter of meters) meter.classList.remove("auto-hidden");
}

function applyAnswerFooterScale(footer, scale) {
  const ratio = clamp(Number(scale) || 1, 0.52, 1);
  const fullSize = ratio >= 0.995;
  footer.style.setProperty("--answer-footer-font", `${Math.max(11.25, 12 * ratio).toFixed(2)}px`);
  footer.style.setProperty("--answer-footer-height", `${Math.max(26, 30 * ratio).toFixed(2)}px`);
  footer.style.setProperty("--answer-footer-padding", `${(fullSize ? 10 : Math.max(2, 10 * ratio - 3)).toFixed(2)}px`);
  footer.style.setProperty("--answer-footer-gap", `${(fullSize ? 8 : Math.max(2, 8 * ratio - 2.5)).toFixed(2)}px`);
  footer.style.setProperty("--answer-footer-tail-gap", `${(fullSize ? 7 : Math.max(2, 7 * ratio - 2)).toFixed(2)}px`);
  footer.style.setProperty("--answer-footer-stop-min", `${(fullSize ? 46 : 0).toFixed(2)}px`);
  footer.style.setProperty("--answer-footer-toggle-min", `${(fullSize ? 42 : 0).toFixed(2)}px`);
  footer.style.setProperty("--answer-footer-radius", `${Math.max(7, 8 * ratio).toFixed(2)}px`);
  footer.dataset.footerScale = ratio.toFixed(3);
}

function syncAnswerFooterScale(footer) {
  if (!footer?.isConnected || footer.clientWidth < 24) return;
  applyAnswerFooterScale(footer, 1);

  const buttons = $$(`button`, footer).filter(button => getComputedStyle(button).display !== "none");
  if (!buttons.length) return;
  const topChildren = [...footer.children].filter(child => getComputedStyle(child).display !== "none");
  const tailButtons = $$(":scope > .answer-tail-actions > button", footer)
    .filter(button => getComputedStyle(button).display !== "none");
  const footerGap = Number.parseFloat(getComputedStyle(footer).columnGap) || 0;
  const tail = $(":scope > .answer-tail-actions", footer);
  const tailGap = tail ? (Number.parseFloat(getComputedStyle(tail).columnGap) || 0) : 0;
  const buttonWidth = buttons.reduce((total, button) => {
    const minWidth = Number.parseFloat(getComputedStyle(button).minWidth) || 0;
    return total + Math.max(button.scrollWidth, minWidth);
  }, 0);
  const naturalWidth = buttonWidth
    + Math.max(0, topChildren.length - 1) * footerGap
    + Math.max(0, tailButtons.length - 1) * tailGap;
  const scale = naturalWidth > 0 ? clamp((footer.clientWidth - 2) / naturalWidth, 0.52, 1) : 1;
  let appliedScale = scale;
  applyAnswerFooterScale(footer, appliedScale);
  for (let attempt = 0; attempt < 2 && footer.scrollWidth > footer.clientWidth + 1; attempt += 1) {
    const correction = (footer.clientWidth - 2) / footer.scrollWidth;
    appliedScale = clamp(appliedScale * correction, 0.52, appliedScale);
    applyAnswerFooterScale(footer, appliedScale);
  }
  if (footer.scrollWidth > footer.clientWidth + 1) applyAnswerFooterScale(footer, 0.52);
  footer.classList.toggle("footer-condensed", scale < 0.995);
}

function syncAnswerFooterScales(root = document) {
  const footers = root.matches?.("[data-answer-footer]") ? [root] : $$("[data-answer-footer]", root);
  for (const footer of footers) syncAnswerFooterScale(footer);
}

function formatTokenCount(value) {
  const number = Math.max(0, Math.round(Number(value) || 0));
  if (number >= 1000000) return `${(number / 1000000).toFixed(number >= 10000000 ? 0 : 1)}M`;
  if (number >= 1000) return `${(number / 1000).toFixed(number >= 10000 ? 0 : 1)}K`;
  return String(number);
}

function synthesisCard(chat, index, modelCount) {
  const record = chat?.synthesis;
  const answer = latestAnswerTurn(record);
  if (!answer) return "";
  const model = state.models.find(item => item.id === answer.teacherModelId);
  const provider = model?.provider || answer.teacherProvider || "custom";
  const label = model?.label || answer.teacherLabel || "答案模型";
  const modelName = model?.model || answer.teacherModel || "综合归纳";
  const running = isModelRunning(chat.id, synthesisWindowId);
  const status = answer.status || "等待其他模型";
  const thinkingVisible = answerThinkingVisible(model, answer, running);
  return `
    <article class="node answer synthesis-answer ${running ? "is-running" : ""}" data-id="${synthesisWindowId}"
      data-drag-id="${synthesisWindowId}" style="${layoutStyle(synthesisWindowId, index, false, modelCount)}">
      <header data-drag-handle class="no-select">
        <div class="answer-identity" data-copy-model-name="${esc(modelName)}" title="双击复制模型号">
          ${providerIconHtml(provider, "card")}
          <div><b>综合答案 · ${esc(label)}</b><span>${esc(modelName)}</span></div>
        </div>
        ${tokenUsageHtml(answer)}
        <div class="node-head-tools">
          <small class="status-pill ${answerStatusClass(status, running)}" data-answer-status>${record.turns.length > 1 ? `第 ${record.turns.length} 轮 · ` : ""}${esc(status)}</small>
          <button class="node-hide" data-act="hide-workspace-window" data-id="${synthesisWindowId}" title="隐藏窗口">隐藏</button>
        </div>
      </header>
      <details data-answer-thinking-wrap ${thinkingVisible ? "" : "hidden"}>
        <summary><span data-answer-thinking-label>${answerThinkingLabel(answer, running)}</span><i></i></summary>
        <div class="md thinking can-select" data-answer-thinking>${answer.thinking ? renderMarkdown(answer.thinking) : ""}</div>
      </details>
      <div class="md can-select" data-answer-body>${answer.text ? renderMarkdown(answer.text) : ""}</div>
      <footer class="no-select" data-answer-footer>${synthesisFooterHtml(answer, running)}</footer>
      ${resizeHandlesHtml()}
    </article>`;
}

function synthesisFooterHtml(answer, running, hidden = false) {
  if (hidden) return hiddenWindowActionsHtml(synthesisWindowId, Boolean(answer?.text?.trim()));
  return `
    ${answer?.text?.trim() ? `<button class="copy-answer" data-act="copy-answer" data-id="${synthesisWindowId}">复制</button>` : `<span class="footer-spacer"></span>`}
    <button class="stop-model danger-soft" data-act="stop-model" data-id="${synthesisWindowId}" ${running ? "" : "disabled"}>停止</button>
    <button class="continue-model" data-act="open-center-composer" ${running ? "disabled" : ""}>继续提问</button>`;
}

function answerThinkingVisible(model, answer, running) {
  return Boolean(answer?.thinking || (running && model?.thinking && answer?.phase === "thinking"));
}

function answerThinkingLabel(answer, running) {
  return running && answer?.phase === "thinking" ? "正在思考" : "思考过程";
}

function modelContinueComposerHtml(modelId) {
  const model = state.models.find(item => item.id === modelId);
  return `
    <section class="model-continue-composer">
      <textarea data-model-continue-input data-id="${esc(modelId)}" placeholder="继续追问这个模型，Enter 发送，Shift + Enter 换行">${esc(state.continueDrafts[modelId] || "")}</textarea>
      <div class="no-select">
        ${modelWebSearchToggleHtml(modelId)}
        <button class="card-thinking ${model?.thinking ? "active" : ""}" data-act="toggle-card-thinking" data-id="${esc(modelId)}" aria-pressed="${model?.thinking ? "true" : "false"}">深度思考</button>
        <button data-act="cancel-model-continue" data-id="${esc(modelId)}">取消</button>
        <button class="primary" data-act="send-model-continue" data-id="${esc(modelId)}">发送</button>
      </div>
    </section>`;
}

function answerFooterHtml(modelId, answer, record, running, hidden = false, composerOpen = false) {
  const hasText = Boolean(answer?.text?.trim());
  if (hidden) return hiddenWindowActionsHtml(modelId, hasText);
  const model = state.models.find(item => item.id === modelId);
  const tailActions = !composerOpen ? `
    <span class="answer-tail-actions">
      ${modelWebSearchToggleHtml(modelId)}
      <button class="card-thinking ${model?.thinking ? "active" : ""}" data-act="toggle-card-thinking" data-id="${esc(modelId)}" aria-pressed="${model?.thinking ? "true" : "false"}">深度思考</button>
      ${record ? `<button class="continue-model" data-act="continue-model" data-id="${esc(modelId)}" ${running ? "disabled" : ""}>继续对话</button>` : ""}
    </span>` : "";
  return `
    ${hasText ? `<button class="copy-answer" data-act="copy-answer" data-id="${esc(modelId)}">复制</button>` : `<span class="footer-spacer"></span>`}
    <button class="stop-model danger-soft" data-act="stop-model" data-id="${esc(modelId)}" ${running ? "" : "disabled"}>停止</button>
    ${tailActions}`;
}

function hiddenWindowActionsHtml(windowId, canCopy = true) {
  return `
    <button class="hidden-copy" data-act="copy-hidden-window" data-id="${esc(windowId)}" ${canCopy ? "" : "disabled"}>复制</button>
    <button class="hidden-restore" data-act="restore-workspace-window" data-id="${esc(windowId)}">恢复</button>
    <button class="hidden-delete" data-act="delete-hidden-window" data-id="${esc(windowId)}">删除</button>`;
}

function toggleCardThinking(modelId) {
  const model = state.models.find(item => item.id === modelId);
  if (!model) return;
  model.thinking = !model.thinking;
  save();
  $$(`[data-act="toggle-card-thinking"][data-id="${CSS.escape(modelId)}"]`).forEach(button => {
    button.classList.toggle("active", model.thinking);
    button.setAttribute("aria-pressed", String(model.thinking));
  });
  if (String(state.answerModelId) === String(modelId)) {
    $$(`[data-act="toggle-answer-model-thinking"]`).forEach(button => {
      button.classList.toggle("active", model.thinking);
      button.setAttribute("aria-pressed", String(model.thinking));
    });
  }
}

function toggleAnswerModelThinking() {
  const selected = selectedAnswerModel();
  if (!selected) {
    state.answerModelPickerOpen = true;
    state.zoomControlOpen = false;
    refreshTopPopoverControls();
    return toast("请先选择答案模型");
  }
  return toggleCardThinking(selected.id);
}

function modelWebSearchEnabled(model) {
  if (!model) return Boolean(state.settings.webSearch);
  return typeof model.webSearch === "boolean" ? model.webSearch : Boolean(state.settings.webSearch);
}

function modelWebSearchToggleHtml(modelId) {
  const model = state.models.find(item => item.id === modelId);
  const active = modelWebSearchEnabled(model);
  return `<button class="card-web-search ${active ? "active" : ""}" data-act="toggle-card-web-search"
    data-id="${esc(modelId)}" aria-pressed="${active}" title="${active ? "关闭" : "开启"}此模型联网搜索">联网</button>`;
}

function toggleCardWebSearch(modelId) {
  const model = state.models.find(item => item.id === modelId);
  if (!model) return;
  model.webSearch = !modelWebSearchEnabled(model);
  save();
  $$(`[data-act="toggle-card-web-search"][data-id="${CSS.escape(modelId)}"]`).forEach(button => {
    button.classList.toggle("active", model.webSearch);
    button.setAttribute("aria-pressed", String(model.webSearch));
    button.title = `${model.webSearch ? "关闭" : "开启"}此模型联网搜索`;
  });
}

function toggleWebSearch() {
  state.settings.webSearch = !state.settings.webSearch;
  save();
  syncWebSearchControls();
}

function syncWebSearchControls() {
  const source = webSearchSourceLabel();
  $$(`[data-act="toggle-web-search"]`).forEach(button => {
    button.classList.toggle("active", state.settings.webSearch);
    button.setAttribute("aria-pressed", String(state.settings.webSearch));
    button.title = `联网搜索：${source}`;
    const label = $("span", button);
    if (label) label.textContent = "联网";
  });
}

function hiddenWindowsPanelHtml() {
  if (!state.hiddenPanelOpen) return "";
  const chat = currentChat();
  const hidden = chat?.hiddenWindowIds || [];
  return `
    <div class="hidden-layer">
      <section class="hidden-window-modal">
        <header class="no-select">
          <div class="hidden-window-title"><b>已隐藏</b><span>${hidden.length} 个窗口</span></div>
          <div class="hidden-window-head-actions">
            <button class="hidden-clear-all" data-act="request-clear-hidden" ${hidden.length ? "" : "disabled"}>一键清空</button>
            <button class="hidden-window-close" data-act="close-hidden-windows" title="关闭">×</button>
          </div>
        </header>
        <div class="hidden-window-list">
          ${hidden.length ? hidden.map(hiddenWindowCardHtml).join("") : `<p>没有已隐藏的窗口</p>`}
        </div>
        ${state.hiddenClearConfirmOpen ? hiddenClearConfirmHtml(hidden.length) : ""}
      </section>
    </div>`;
}

function hiddenClearConfirmHtml(count) {
  return `
    <div class="hidden-confirm-layer">
      <section class="hidden-confirm" role="dialog" aria-modal="true" aria-label="确认清空已隐藏窗口">
        <span class="hidden-confirm-mark" aria-hidden="true">!</span>
        <b>清空全部已隐藏窗口？</b>
        <p>将从当前会话删除 ${count} 个窗口及其内容，此操作无法撤销。</p>
        <div>
          <button data-act="cancel-clear-hidden">否</button>
          <button class="confirm-danger" data-act="confirm-clear-hidden">是，清空</button>
        </div>
      </section>
    </div>`;
}

function refreshHiddenPanel() {
  $(".hidden-layer")?.remove();
  if (!state.hiddenPanelOpen) return;
  const template = document.createElement("template");
  template.innerHTML = hiddenWindowsPanelHtml().trim();
  const next = template.content.firstElementChild;
  $(".shell")?.append(next);
  bindWorkspaceControls(next);
  renderMathContent();
}

function refreshHiddenClearConfirm() {
  const current = $(".hidden-confirm-layer");
  if (!state.hiddenClearConfirmOpen) return current?.remove();
  if (current) return;
  const modal = $(".hidden-window-modal");
  if (!modal) return;
  const template = document.createElement("template");
  template.innerHTML = hiddenClearConfirmHtml(hiddenWindowIds().length).trim();
  if (template.content.firstElementChild) modal.append(template.content.firstElementChild);
}

async function closeHiddenWindowsPanel() {
  if (!state.hiddenPanelOpen) return;
  await animatePopupExit($(".hidden-layer"));
  state.hiddenPanelOpen = false;
  state.hiddenClearConfirmOpen = false;
  save();
  refreshHiddenPanel();
}

function hiddenWindowCardHtml(windowId) {
  if (windowId === "center") {
    const prompt = currentChat()?.prompt || "";
    return `
      <article class="hidden-card center-hidden-card">
        <header><div><b>问题</b><span>主输入窗口</span></div></header>
        <div class="md can-select hidden-question-preview">${prompt ? renderMarkdown(prompt) : ""}</div>
        <footer class="hidden-card-actions">${hiddenWindowActionsHtml("center", Boolean(prompt.trim()))}</footer>
      </article>`;
  }

  if (windowId === synthesisWindowId) {
    const record = currentChat()?.synthesis;
    const answer = latestAnswerTurn(record);
    if (!answer) return "";
    const model = state.models.find(item => item.id === answer.teacherModelId);
    const provider = model?.provider || answer.teacherProvider || "custom";
    const label = model?.label || answer.teacherLabel || "答案模型";
    const modelName = model?.model || answer.teacherModel || "综合归纳";
    const running = isModelRunning(currentChat()?.id, synthesisWindowId);
    const status = answer.status || "等待其他模型";
    return `
      <article class="hidden-card answer synthesis-answer ${running ? "is-running" : ""}" data-id="${synthesisWindowId}">
        <header>
          <div class="answer-identity" data-copy-model-name="${esc(modelName)}" title="双击复制模型号">${providerIconHtml(provider, "card")}<div><b>综合答案 · ${esc(label)}</b><span>${esc(modelName)}</span></div></div>
          ${tokenUsageHtml(answer)}
          <small class="status-pill ${answerStatusClass(status, running)}" data-answer-status>${esc(status)}</small>
        </header>
        <div class="md can-select" data-answer-body>${answer.text ? renderMarkdown(answer.text) : ""}</div>
        <footer class="hidden-card-actions" data-answer-footer>${synthesisFooterHtml(answer, running, true)}</footer>
      </article>`;
  }

  const model = state.models.find(item => item.id === windowId);
  if (!model) return "";
  const record = currentChat()?.answers?.[model.id];
  const answer = latestAnswerTurn(record);
  const running = isModelRunning(currentChat()?.id, model.id);
  const status = answer?.status || "等待提问";
  const thinkingVisible = answerThinkingVisible(model, answer, running);
  return `
    <article class="hidden-card answer ${running ? "is-running" : ""}" data-id="${esc(model.id)}">
      <header>
        <div class="answer-identity" data-copy-model-name="${esc(model.model)}" title="双击复制模型号">${providerIconHtml(model.provider, "card")}<div><b>${esc(model.label)}</b><span>${esc(model.model)}</span></div></div>
        <small class="status-pill ${answerStatusClass(status, running)}" data-answer-status>${esc(status)}</small>
      </header>
      <details data-answer-thinking-wrap ${thinkingVisible ? "" : "hidden"}>
        <summary><span data-answer-thinking-label>${answerThinkingLabel(answer, running)}</span><i></i></summary>
        <div class="md thinking can-select" data-answer-thinking>${answer?.thinking ? renderMarkdown(answer.thinking) : ""}</div>
      </details>
      <div class="md can-select" data-answer-body>${answer?.text ? renderMarkdown(answer.text) : ""}</div>
      <footer class="hidden-card-actions" data-answer-footer>${hiddenWindowActionsHtml(model.id, Boolean(answer?.text?.trim()))}</footer>
    </article>`;
}

function hideWorkspaceWindow(windowId) {
  const chat = currentChat();
  if (!chat || !windowId) return;
  chat.hiddenWindowIds ||= [];
  if (!chat.hiddenWindowIds.includes(windowId)) chat.hiddenWindowIds.push(windowId);
  if (state.continueComposerModelId === windowId) state.continueComposerModelId = "";
  save();
  syncHiddenWindowButton();
  const node = $(`[data-drag-id="${CSS.escape(windowId)}"]`);
  if (!node) return;
  node.classList.add("window-hiding");
  const delay = state.settings.motion === "low" ? 0 : 130;
  setTimeout(() => node.remove(), delay);
}

async function restoreWorkspaceWindow(windowId) {
  const chat = currentChat();
  if (!chat) return;
  const remaining = (chat.hiddenWindowIds || []).filter(id => id !== windowId);
  if (!remaining.length) await animatePopupExit($(".hidden-layer"));
  chat.hiddenWindowIds = remaining;
  chat.removedWindowIds = (chat.removedWindowIds || []).filter(id => id !== windowId);
  if (!chat.hiddenWindowIds.length) state.hiddenPanelOpen = false;
  save();
  refreshWorkspace();
  refreshHiddenPanel();
}

async function copyHiddenWindow(windowId) {
  if (windowId !== "center") return copyAnswer(windowId);
  const text = currentChat()?.prompt || "";
  if (!text.trim()) return;
  await navigator.clipboard.writeText(text);
  toast("已复制");
}

async function deleteHiddenWindows(windowIds, closePanel = false, closeAlreadyAnimated = false) {
  const chat = currentChat();
  if (!chat) return;
  const ids = new Set(windowIds.filter(Boolean));
  const remaining = (chat.hiddenWindowIds || []).filter(id => !ids.has(id));
  const willClosePanel = closePanel || !remaining.length;
  if (willClosePanel && !closeAlreadyAnimated) await animatePopupExit($(".hidden-layer"));
  const requests = Object.entries(state.running)
    .filter(([, run]) => run.chatId === chat.id && ids.has(run.modelId))
    .map(([requestId]) => requestId);
  await Promise.all(requests.map(requestId => window.askManyApi.abort(requestId).catch(() => null)));
  for (const requestId of requests) delete state.running[requestId];

  chat.hiddenWindowIds = (chat.hiddenWindowIds || []).filter(id => !ids.has(id));
  chat.removedWindowIds = [...new Set([...(chat.removedWindowIds || []), ...ids])];
  for (const id of ids) {
    if (id === synthesisWindowId) chat.synthesis = null;
    else if (id !== "center") delete chat.answers?.[id];
    delete state.layouts[id];
    delete state.continueDrafts[id];
  }
  if (ids.has(state.continueComposerModelId)) state.continueComposerModelId = "";
  state.hiddenClearConfirmOpen = false;
  if (closePanel || !chat.hiddenWindowIds.length) state.hiddenPanelOpen = false;
  save();
  refreshWorkspace();
  refreshHiddenPanel();
}

function requestClearHiddenWindows() {
  if (!hiddenWindowIds().length) return;
  state.hiddenClearConfirmOpen = true;
  save();
  refreshHiddenClearConfirm();
}

async function cancelClearHiddenWindows() {
  await animatePopupExit($(".hidden-confirm-layer"));
  state.hiddenClearConfirmOpen = false;
  save();
  refreshHiddenClearConfirm();
}

async function confirmClearHiddenWindows() {
  await animatePopupExit($(".hidden-layer"));
  return deleteHiddenWindows([...hiddenWindowIds()], true, true);
}

function latestAnswerTurn(answer) {
  return answer?.turns?.at(-1) || answer || null;
}

function isModelRunning(chatId, modelId) {
  return Object.values(state.running).some(run => run.chatId === chatId && run.modelId === modelId);
}

function resizeHandlesHtml() {
  return resizeDirections.map(direction => `<span class="resize-handle ${direction}" data-resize="${direction}"></span>`).join("");
}

function orderedWorkspaceIds(rawIds = enabledModels().map(model => model.id).concat("center")) {
  const ids = [...new Set(rawIds.map(String))];
  const available = new Set(ids);
  const order = state.windowOrder.filter(id => available.has(id));
  for (const id of ids) if (!order.includes(id)) order.push(id);
  state.windowOrder = order;
  return order;
}

function windowZIndex(id) {
  const order = orderedWorkspaceIds();
  const index = order.indexOf(String(id));
  return 10 + (index < 0 ? 0 : index);
}

function applyWindowOrder(root = document) {
  const nodes = root.matches?.(".node[data-drag-id]") ? [root] : $$(`.node[data-drag-id]`, root);
  if (!nodes.length) return;
  const ids = nodes.map(node => node.dataset.dragId);
  const order = orderedWorkspaceIds(ids);
  nodes.forEach(node => {
    const index = order.indexOf(node.dataset.dragId);
    node.style.zIndex = String(10 + Math.max(0, index));
  });
}

function bringWorkspaceWindowToFront(id, node = null) {
  if (!id) return;
  const ids = $$("#orbit > .node[data-drag-id]").map(item => item.dataset.dragId);
  const order = orderedWorkspaceIds(ids).filter(item => item !== id);
  order.push(id);
  state.windowOrder = order;
  applyWindowOrder($("#orbit") || document);
  if (node) node.style.zIndex = String(10 + order.length - 1);
  scheduleCanvasViewSave();
}

function layoutStyle(id, index, center = false, modelCount = enabledModels().length) {
  const layout = state.layouts?.[id];
  const zIndex = windowZIndex(id);
  if (layout) {
    return `left:${layout.left}px;top:${layout.top}px;width:${layout.width}px;height:${layout.height}px;transform:none;z-index:${zIndex};`;
  }

  const slot = defaultWindowSlot(index, center, modelCount);
  return `--x:${slot.x}%;--y:${slot.y}%;z-index:${zIndex};`;
}

function defaultWindowSlot(index, center, modelCount) {
  if (modelCount <= 8) return center ? { x: 50, y: 51 } : defaultSlots[index];

  const rows = 3 + Math.ceil((modelCount - 8) / 3);
  if (center) return { x: 50, y: (1.5 / rows) * 100 };
  if (index < 8) {
    const cells = [
      [0, 0], [1, 0], [2, 0],
      [0, 1], [2, 1],
      [0, 2], [1, 2], [2, 2]
    ];
    const [column, row] = cells[index];
    return { x: [18, 50, 82][column], y: ((row + .5) / rows) * 100 };
  }

  const extra = index - 8;
  const column = extra % 3;
  const row = 3 + Math.floor(extra / 3);
  return { x: [18, 50, 82][column], y: ((row + .5) / rows) * 100 };
}

function arrangeWorkspace() {
  const viewport = $("[data-canvas-viewport]");
  const chat = currentChat();
  const uniqueWindowIds = [...new Set(enabledModels().map(model => model.id).concat("center"))];
  if (!viewport || !uniqueWindowIds.length) return;

  if (chat) {
    const restored = new Set(uniqueWindowIds.concat(synthesisWindowId));
    chat.hiddenWindowIds = (chat.hiddenWindowIds || []).filter(id => !restored.has(id));
    chat.removedWindowIds = (chat.removedWindowIds || []).filter(id => !restored.has(id));
  }
  state.windowOrder = orderedWorkspaceIds(uniqueWindowIds.filter(id => id !== "center")).concat("center");

  const viewportWidth = Math.max(320, viewport.clientWidth);
  const viewportHeight = Math.max(260, viewport.clientHeight);
  const cardWidth = 318;
  const cardHeight = 205;
  const gap = 22;
  let best = null;

  for (let columns = 1; columns <= uniqueWindowIds.length; columns += 1) {
    const rows = Math.ceil(uniqueWindowIds.length / columns);
    const contentWidth = columns * cardWidth + (columns - 1) * gap;
    const contentHeight = rows * cardHeight + (rows - 1) * gap;
    const fit = Math.min(1, (viewportWidth - 28) / contentWidth, (viewportHeight - 28) / contentHeight);
    if (!best || fit > best.fit) best = { columns, rows, contentWidth, contentHeight, fit };
  }

  const scale = clamp(best.fit, 0.18, 1);
  const slots = Array.from({ length: best.columns * best.rows }, (_value, index) => index);
  const centerSlot = Math.min(
    slots.length - 1,
    Math.floor(best.rows / 2) * best.columns + Math.floor((best.columns - 1) / 2)
  );
  const hasCenter = uniqueWindowIds.includes("center");
  const otherWindowIds = uniqueWindowIds.filter(id => id !== "center");
  const assignments = [];
  if (hasCenter) assignments.push(["center", centerSlot]);
  const remainingSlots = slots.filter(index => !hasCenter || index !== centerSlot);
  otherWindowIds.forEach((id, index) => assignments.push([id, remainingSlots[index]]));

  state.layouts = {};
  for (const [id, slot] of assignments) {
    const column = slot % best.columns;
    const row = Math.floor(slot / best.columns);
    state.layouts[id] = {
      left: column * (cardWidth + gap),
      top: row * (cardHeight + gap),
      width: cardWidth,
      height: cardHeight
    };
  }
  state.canvasView = {
    x: (viewportWidth - best.contentWidth * scale) / 2,
    y: (viewportHeight - best.contentHeight * scale) / 2,
    scale
  };
  save();
  refreshWorkspace();
  applyCanvasView();
  requestAnimationFrame(() => {
    const rendered = $$("#orbit > .node[data-drag-id]");
    const renderedIds = new Set(rendered.map(node => node.dataset.dragId));
    const missing = uniqueWindowIds.filter(id => !renderedIds.has(id));
    if (missing.length || rendered.length !== uniqueWindowIds.length) {
      refreshWorkspace();
      applyCanvasView();
    }
    requestAnimationFrame(() => {
      applyWindowOrder($("#orbit") || document);
      const finalCount = $$("#orbit > .node[data-drag-id]").length;
      toast(finalCount === uniqueWindowIds.length
        ? `已整理全部 ${finalCount} 个窗口`
        : `窗口恢复异常：应有 ${uniqueWindowIds.length} 个，当前 ${finalCount} 个`);
    });
  });
}

function panelView() {
  if (!state.panel) return "";

  if (state.panel === "models") {
    return `
      <div class="modal-layer" data-act="close-panel">
      <section class="panel modal model-modal" data-modal>
        <header class="no-select"><b>模型提供商</b><button data-act="close-panel">×</button></header>
        ${modelManagerHtml(true)}
        ${keyManagerHtml(state.keyModalProvider)}
        ${modelPickerHtml()}
      </section>
      </div>`;
  }

  if (state.panel === "settings") {
    return `
      <div class="modal-layer" data-act="close-panel">
      <section class="panel modal settings-panel" data-modal>
        <header class="no-select"><b class="settings-title"><span aria-hidden="true">&#xE713;</span>设置</b><button data-act="close-panel">×</button></header>
        <div class="settings-layout">
          <aside class="settings-sidebar no-select">
            <button class="settings-reset" data-act="reset-settings" title="恢复默认设置">
              <span aria-hidden="true">&#xE777;</span><b>重置</b><small>恢复默认</small>
            </button>
          </aside>
          <div class="settings-page">
            ${liquidSettingHtml("theme", "主题", [
              ["light", "浅色"], ["dark", "深色"], ["system", "跟随系统"]
            ])}
            ${themeColorSettingHtml()}
            ${liquidSettingHtml("windowControls", "窗口控制", [
              ["mac", "Mac"], ["windows", "Windows"]
            ])}
            ${liquidSettingHtml("surfaceStyle", "界面样式", [
              ["soft", "柔和"], ["balanced", "平衡"], ["clear", "清透"]
            ])}
            ${numberSettingHtml("surfaceOpacity", "窗口不透明度（%）", 35, 100, 1)}
            ${liquidSettingHtml("fontSize", "字体大小", [
              ["smaller", "较小"], ["small", "小"], ["standard", "标准"],
              ["large", "大"], ["larger", "较大"], ["largest", "最大"]
            ], "font-liquid")}
            ${liquidSettingHtml("motion", "动画效果", [
              ["low", "低"], ["medium", "中"], ["high", "高"]
            ])}
            ${liquidSettingHtml("searchProvider", "搜索来源", [
              ["baidu", "百度"], ["bing", "必应"], ["both", "双搜"]
            ])}
            ${numberSettingHtml("temperature", "模型温度", 0, 2, 0.1)}
            ${numberSettingHtml("contextLength", "上下文长度", 1000, 1000000, 1000)}
            ${liquidSettingHtml("thinkingEffort", "思考强度", [
              ["low", "低"], ["medium", "中"], ["high", "高"]
            ])}
            ${liquidSettingHtml("tokenMetric", "用量显示", [
              ["total", "总输出"], ["read", "读取"], ["think", "思考"], ["output", "正文输出"]
            ])}
          </div>
        </div>
      </section>
      </div>`;
  }

  return "";
}

function liquidSettingHtml(key, label, options, extraClass = "") {
  const current = state.settings[key];
  const index = Math.max(0, options.findIndex(([value]) => value === current));
  return `
    <section class="settings-option">
      <b>${esc(label)}</b>
      <div class="liquid-segment ${extraClass} no-select" data-liquid-setting="${esc(key)}" style="--segments:${options.length};--thumb-left:${(index / options.length) * 100}%;--thumb-width:${100 / options.length}%">
        <span class="liquid-thumb"></span>
        ${options.map(([value, text]) => `
          <button class="${value === current ? "active" : ""}" data-act="set-liquid-setting" data-key="${esc(key)}" data-value="${esc(value)}">${esc(text)}</button>
        `).join("")}
      </div>
    </section>`;
}

function themeColorSettingHtml() {
  const colors = ["#7167e8", "#3b82f6", "#22a893", "#d85f74", "#d68b32", "#59636f"];
  const current = normalizeHexColor(state.settings.themeColor);
  return `
    <section class="settings-option theme-color-option">
      <b>主题颜色</b>
      <div class="color-palette no-select">
        ${colors.map(color => `<button class="color-swatch ${current === color ? "active" : ""}" data-act="set-theme-color" data-value="${color}" style="--swatch:${color}" title="${color}"></button>`).join("")}
        <label class="custom-color" title="自定义主题颜色">
          <input data-setting="themeColor" type="color" value="${esc(current)}">
        </label>
      </div>
    </section>`;
}

async function setPanel(panel = "") {
  hideTokenUsagePopover();
  const nextPanel = state.panel === panel ? "" : panel;
  if (state.panel) await animatePopupExit($(".workspace > .modal-layer"));
  state.panel = nextPanel;
  resetTransientPanelState();
  save();
  refreshPanel();
}

async function closePanel() {
  if (!state.panel) return;
  await animatePopupExit($(".workspace > .modal-layer"));
  state.panel = "";
  resetTransientPanelState();
  save();
  refreshPanel();
}

function resetTransientPanelState() {
  state.openModelMenuId = "";
  state.providerDeleteCandidate = "";
  state.keyModalProvider = "";
  state.modelPickerProvider = "";
  state.serverModels = [];
  state.fetchingModels = false;
}

function refreshPanel() {
  $(".workspace > .modal-layer")?.remove();
  if (!state.panel) return;
  const template = document.createElement("template");
  template.innerHTML = panelView().trim();
  const next = template.content.firstElementChild;
  $(".workspace")?.append(next);
  bindPanelControls(next);
}

function resetSettings() {
  state.settings = { ...defaultState().settings };
  state.settingsDefaultsVersion = 3;
  save();
  applyAppearance();

  const currentChrome = $(".chrome");
  if (currentChrome) {
    const template = document.createElement("template");
    template.innerHTML = chromeHtml().trim();
    currentChrome.replaceWith(template.content.firstElementChild);
  }

  refreshPanel();
  refreshWorkspace();
  syncWebSearchControls();
  toast("已恢复默认设置");
}

function numberSettingHtml(key, label, min, max, step) {
  const value = state.settings[key];
  return `
    <label class="settings-option number-setting">
      <b>${esc(label)}</b>
      <input data-setting="${key}" data-kind="range" type="range" min="${min}" max="${max}" step="${step}" value="${esc(value)}">
      <input data-setting="${key}" data-kind="number" type="number" min="${min}" max="${max}" step="${step}" value="${esc(value)}">
    </label>`;
}

function currentChat() {
  return state.chats.find(chat => chat.id === state.activeChatId) || null;
}

function enabledModels() {
  return state.models.filter(model => model.enabled && providerIsEnabled(model.provider));
}

function bindInputs() {
  bindWorkspaceControls($("#app"));
  bindPanelControls($("#app"));
}

function markAnswerActionsScrolling(card) {
  if (!card?.isConnected) return;
  card.classList.add("actions-scrolling");
  const pending = answerActionRevealTimers.get(card);
  if (pending) clearTimeout(pending);
  const delay = state.settings.motion === "high" ? 320 : state.settings.motion === "medium" ? 260 : 180;
  const timer = setTimeout(() => {
    answerActionRevealTimers.delete(card);
    card.classList.remove("actions-scrolling");
  }, delay);
  answerActionRevealTimers.set(card, timer);
}

function answerWheelPixels(event, scroller) {
  if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) return event.deltaY * Math.max(1, scroller.clientHeight);
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) {
    const lineHeight = Number.parseFloat(getComputedStyle(scroller).lineHeight) || 20;
    return event.deltaY * lineHeight;
  }
  return event.deltaY;
}

function routeWheelToAnswerScroller(event, card, scroller) {
  if (event.ctrlKey || !scroller || scroller.scrollHeight <= scroller.clientHeight + 1) return false;
  const maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
  const nextScroll = clamp(scroller.scrollTop + answerWheelPixels(event, scroller), 0, maxScroll);
  if (Math.abs(nextScroll - scroller.scrollTop) < 0.5) return false;
  event.preventDefault();
  event.stopPropagation();
  scroller.scrollTop = nextScroll;
  markAnswerActionsScrolling(card);
  return true;
}

function bindAnswerScrollBehavior(root = document) {
  const answerSelector = ".node.answer, .hidden-card.answer";
  const cards = root.matches?.(answerSelector) ? [root] : $$(answerSelector, root);
  for (const card of cards) {
    if (card.dataset.answerScrollBound === "true") continue;
    card.dataset.answerScrollBound = "true";
    const scrollers = $$(`:scope > [data-answer-body], :scope > details [data-answer-thinking]`, card);
    for (const scroller of scrollers) {
      scroller.addEventListener("scroll", () => markAnswerActionsScrolling(card), { passive: true });
      scroller.addEventListener("wheel", () => markAnswerActionsScrolling(card), { passive: true });
    }
    $$(`:scope > details[data-answer-thinking-wrap]`, card).forEach(details => {
      details.addEventListener("wheel", event => {
        routeWheelToAnswerScroller(event, card, $("[data-answer-thinking]", details));
      }, { passive: false });
    });
    card.addEventListener("wheel", event => {
      if (!event.target.closest("[data-answer-footer]")) return;
      const body = $(":scope > [data-answer-body]", card);
      routeWheelToAnswerScroller(event, card, body);
    }, { passive: false });
  }
}

function bindWorkspaceControls(root = document) {
  const draft = $("#draft", root);
  if (draft && draft.dataset.workspaceBound !== "true") {
    draft.dataset.workspaceBound = "true";
    draft.addEventListener("input", event => {
      state.draft = event.target.value;
      updateMentionMenuFromDraft(event.target);
      syncCenterReadTokens();
      save();
    });
    draft.addEventListener("keydown", event => {
      if (state.mentionOpen && event.key === "Escape") {
        event.preventDefault();
        return closeMentionMenu();
      }
      if (state.mentionOpen && ["ArrowDown", "ArrowUp"].includes(event.key)) {
        event.preventDefault();
        return moveMentionSelection(event.key === "ArrowDown" ? 1 : -1);
      }
      if (event.key === "Enter" && !event.shiftKey) {
        if (state.mentionOpen) {
          const selected = $(".mention-option.keyboard-active:not([hidden])", $("[data-mention-menu]"));
          if (selected) {
            event.preventDefault();
            return insertMention(selected);
          }
        }
        event.preventDefault();
        sendPrompt();
      }
    });
    draft.addEventListener("copy", event => {
      if (!state.draft.trim()) event.preventDefault();
    });
  }
  $$(`[data-model-continue-input]`, root).forEach(bindContinueInput);
  $$(`[data-token-usage]`, root).forEach(bindTokenUsageMeter);
  bindAnswerScrollBehavior(root);
  $$(`[data-role="canvas-zoom"]`, root).forEach(input => {
    if (input.dataset.workspaceBound === "true") return;
    input.dataset.workspaceBound = "true";
    syncRangeProgress(input);
    input.addEventListener("input", event => {
      setCanvasScale(Number(event.target.value) / 100);
      syncRangeProgress(event.target);
    });
  });
  applyWindowOrder(root);
  syncCardActionsVisibility(root);
  syncCardThinkingVisibility(root);
  scheduleTokenMeterVisibility(root);
}

function bindPanelControls(root = document) {
  $$(`[data-field]`, root).forEach(input => {
    if (input.dataset.panelBound === "true") return;
    input.dataset.panelBound = "true";
    input.addEventListener("input", updateModelField);
    input.addEventListener("change", updateModelField);
  });

  $$(`[data-setting]`, root).forEach(input => {
    if (input.dataset.panelBound === "true") return;
    input.dataset.panelBound = "true";
    input.addEventListener("input", updateSetting);
    input.addEventListener("change", updateSetting);
    if (input.type === "range") syncRangeProgress(input);
  });

  $$(`[data-custom]`, root).forEach(input => {
    if (input.dataset.panelBound === "true") return;
    input.dataset.panelBound = "true";
    input.addEventListener("input", updateCustomDraft);
    input.addEventListener("change", updateCustomDraft);
  });

  bindProviderControls(root);
}

function bindProviderControls(root = document) {
  $$(`[data-provider-field]`, root).forEach(input => {
    if (input.dataset.providerBound === "true") return;
    input.dataset.providerBound = "true";
    input.addEventListener("input", updateProviderField);
    input.addEventListener("change", updateProviderField);
  });

  $$(`[data-key-value]`, root).forEach(input => {
    if (input.dataset.providerBound === "true") return;
    input.dataset.providerBound = "true";
    input.addEventListener("input", updateProviderKeyValue);
    input.addEventListener("change", updateProviderKeyValue);
  });

  $$(`[data-provider-toggle]`, root).forEach(input => {
    if (input.dataset.providerBound === "true") return;
    input.dataset.providerBound = "true";
    input.addEventListener("change", toggleProviderEnabled);
  });

  const search = $(`[data-role='provider-search']`, root);
  if (search && search.dataset.providerBound !== "true") {
    search.dataset.providerBound = "true";
    search.addEventListener("input", event => {
      state.providerSearch = event.target.value;
      save();
      refreshProviderList();
    });
  }

  $$(`[data-role='model-draft']`, root).forEach(input => {
    if (input.dataset.providerBound === "true") return;
    input.dataset.providerBound = "true";
    input.addEventListener("input", event => {
      state.modelDrafts[event.target.dataset.provider] = event.target.value;
      save();
    });
  });

  const serverProvider = $(`[data-role='server-provider']`, root);
  if (serverProvider && serverProvider.dataset.providerBound !== "true") {
    serverProvider.dataset.providerBound = "true";
    serverProvider.addEventListener("change", event => {
      state.serverProvider = event.target.value;
      save();
      refreshProviderManager();
    });
  }
}

function bindContinueInput(input) {
  if (!input || input.dataset.bound === "true") return;
  input.dataset.bound = "true";
  input.addEventListener("input", event => {
    state.continueDrafts[event.target.dataset.id] = event.target.value;
    save();
  });
  input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      continueConversation(event.target.dataset.id, event.target.value);
    }
  });
}

function updateSetting(event) {
  const key = event.target.dataset.setting;
  if ((event.target.type === "number" || event.target.type === "range") && event.target.value === "") return;
  let value = event.target.type === "number" || event.target.type === "range" ? Number(event.target.value) : event.target.value;
  if (event.target.type === "number" || event.target.type === "range") {
    value = clamp(value, Number(event.target.min), Number(event.target.max));
  }
  if (key === "themeColor") {
    value = normalizeHexColor(value);
    state.settings.themeColorSource = "custom";
  }
  state.settings[key] = value;
  save();
  if (["fontSize", "themeColor", "surfaceOpacity"].includes(key)) applyAppearance();
  syncSettingInputs(key, value);
  if (key === "themeColor") syncThemeColorControls();
}

function updateChoiceButtons(action, value) {
  $$(`[data-act="${action}"]`).forEach(button => {
    button.classList.toggle("active", button.dataset.value === value);
  });
}

function syncSettingInputs(key, value) {
  $$(`[data-setting="${key}"]`).forEach(input => {
    if (document.activeElement !== input) input.value = value;
    if (input.type === "range") syncRangeProgress(input);
  });
}

function syncRangeProgress(input) {
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const value = Number(input.value || min);
  const progress = max > min ? ((value - min) / (max - min)) * 100 : 0;
  input.style.setProperty("--range-progress", `${clamp(progress, 0, 100)}%`);
}

function applyLiquidSetting(key, value) {
  const control = $(`[data-liquid-setting="${CSS.escape(key)}"]`);
  if (!control) return;
  const buttons = $$(`button[data-key="${CSS.escape(key)}"]`, control);
  const index = buttons.findIndex(button => button.dataset.value === value);
  if (index < 0) return;
  state.settings[key] = value;
  save();
  applyAppearance();
  control.style.setProperty("--thumb-left", `${(index / buttons.length) * 100}%`);
  control.style.setProperty("--thumb-width", `${100 / buttons.length}%`);
  buttons.forEach((button, buttonIndex) => button.classList.toggle("active", buttonIndex === index));

  if (key === "windowControls") {
    const current = $(".chrome");
    if (current) {
      const template = document.createElement("template");
      template.innerHTML = chromeHtml().trim();
      current.replaceWith(template.content.firstElementChild);
    }
  }
  if (key === "searchProvider") syncWebSearchControls();
  if (key === "tokenMetric") {
    refreshWorkspace();
    refreshHiddenPanel();
  }
}

function syncThemeColorControls() {
  const current = normalizeHexColor(state.settings.themeColor);
  $$(".color-swatch").forEach(button => {
    button.classList.toggle("active", state.settings.themeColorSource === "preset" && button.dataset.value === current);
  });
  const input = $("[data-setting='themeColor']");
  if (input && document.activeElement !== input) input.value = current;
}

function updateCustomDraft(event) {
  const key = event.target.dataset.custom;
  state.customDraft[key] = event.target.type === "checkbox" ? event.target.checked : event.target.value;
  save();
}

function updateModelField(event) {
  const card = event.target.closest("[data-id]");
  const model = state.models.find(item => item.id === card?.dataset.id);
  if (!model) return;

  const field = event.target.dataset.field;
  const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
  model[field] = value;
  if (field === "enabled" && !value && model.id === state.answerModelId) state.answerModelId = "";

  if (field === "provider") {
    const template = providerTemplates[value] || providerTemplates.custom;
    model.label = template.label;
    model.baseUrl = template.baseUrl;
    model.model = "";
    model.apiKey = keyForProvider(value);
    model.thinking = value !== "ollama";
  }

  save();
  if (["provider", "enabled", "thinking"].includes(field)) render();
}

function updateProviderField(event) {
  const provider = event.target.dataset.provider;
  const field = event.target.dataset.providerField;
  if (!provider || !field) return;

  const config = providerConfig(provider);
  config[field] = event.target.value;
  for (const model of state.models.filter(item => item.provider === provider)) {
    if (field === "baseUrl") model.baseUrl = event.target.value;
    if (field === "apiKey") model.apiKey = event.target.value;
  }
  save();
  syncProviderInputs(provider, field, event.target.value);
}

function syncProviderInputs(provider, field, value) {
  $$(`[data-provider="${provider}"][data-provider-field="${field}"]`).forEach(input => {
    if (document.activeElement !== input) input.value = value;
  });
}

function updateProviderKeyValue(event) {
  const provider = event.target.dataset.provider;
  const index = Number(event.target.dataset.index || 0);
  const keys = editableProviderKeys(provider);
  keys[index] = event.target.value;
  setProviderKeys(provider, keys);
  save();
  syncProviderInputs(provider, "apiKey", providerApiKey(provider));
}

async function toggleProviderEnabled(event) {
  const provider = event.target.dataset.providerToggle;
  if (!provider) return;
  providerConfig(provider).enabled = event.target.checked;
  if (!event.target.checked && state.models.some(model => model.provider === provider && model.id === state.answerModelId)) {
    state.answerModelId = "";
  }
  save();
  refreshProviderManager();
  refreshTopPopoverControls();
}

async function sendPrompt() {
  const allModels = enabledModels();
  if (!allModels.length) return toast("先启用至少一个模型");
  const route = resolveMentionRouting((state.draft || "").trim(), allModels);
  const promptText = route.prompt;
  if (!promptText) return toast("先输入问题");
  if (!route.models.length) return toast("没有匹配到已启用模型");

  const fullPrompt = buildPrompt(promptText);
  const chat = {
    id: uid(),
    title: promptText.slice(0, 24),
    prompt: promptText,
    createdAt: new Date().toISOString(),
    folderId: state.selectedHistoryFolderId || "",
    answers: {}
  };

  state.chats.unshift(chat);
  state.activeChatId = chat.id;
  state.draft = "";
  state.mentionOpen = false;
  state.attachments = [];
  state.centerComposerOpen = false;

  const sourceTurns = route.models.map(model => {
    const started = startModelTurn(chat, model, promptText, fullPrompt);
    return { modelId: model.id, turnId: started.turn.id };
  });
  prepareSynthesisTurn(chat, promptText, sourceTurns);

  save();
  render();
}

function startModelTurn(chat, model, promptText, fullPrompt) {
  const answer = chat.answers[model.id] ||= { turns: [] };
  answer.turns ||= [];
  const webSearch = modelWebSearchEnabled(model);
  const turn = {
    id: uid(),
    prompt: promptText,
    content: fullPrompt,
    status: webSearch ? "联网搜索中" : (model.thinking ? "思考中" : "输出中"),
    phase: webSearch ? "searching" : (model.thinking ? "thinking" : "output"),
    text: "",
    thinking: ""
  };
  answer.turns.push(turn);

  const requestId = uid();
  state.running[requestId] = { chatId: chat.id, modelId: model.id, turnId: turn.id };
  const messages = conversationMessages(answer);
  turn.usage = {
    read: estimateTokenCount(messages.map(message => message.content).join("\n\n")),
    think: 0,
    output: 0,
    total: 0,
    exact: false
  };
  window.askManyApi.start({
    requestId,
    model,
    prompt: fullPrompt,
    searchQuery: promptText,
    messages,
    settings: { ...state.settings, webSearch }
  }).catch(error => {
    turn.status = `错误：${error.message || error}`;
    turn.phase = "error";
    delete state.running[requestId];
    save();
    scheduleAnswerPaint(chat.id, model.id, true);
    maybeStartSynthesis(chat.id);
  });
  return { turn, requestId };
}

function prepareSynthesisTurn(chat, promptText, sourceTurns) {
  const teacher = selectedAnswerModel();
  if (!teacher || !sourceTurns.length) return null;
  chat.synthesis ||= { turns: [] };
  chat.synthesis.turns ||= [];
  chat.hiddenWindowIds = (chat.hiddenWindowIds || []).filter(id => id !== synthesisWindowId);
  chat.removedWindowIds = (chat.removedWindowIds || []).filter(id => id !== synthesisWindowId);
  const turn = {
    id: uid(),
    prompt: promptText,
    content: "",
    sourceTurns,
    teacherModelId: teacher.id,
    teacherProvider: teacher.provider,
    teacherLabel: teacher.label,
    teacherModel: teacher.model,
    started: false,
    status: "等待其他模型",
    phase: "waiting",
    text: "",
    thinking: "",
    usage: { read: 0, think: 0, output: 0, total: 0, exact: false }
  };
  chat.synthesis.turns.push(turn);
  return turn;
}

function maybeStartSynthesis(chatId) {
  if (isModelRunning(chatId, synthesisWindowId)) return;
  const chat = state.chats.find(item => item.id === chatId);
  const turns = chat?.synthesis?.turns || [];
  const terminalPhases = new Set(["done", "error", "stopped"]);
  const turn = turns.find(candidate => !candidate.started && (candidate.sourceTurns || []).every(source => {
    const sourceTurn = chat.answers?.[source.modelId]?.turns?.find(item => item.id === source.turnId);
    return !sourceTurn || terminalPhases.has(sourceTurn.phase);
  }));
  if (!turn) return;

  turn.started = true;
  const teacher = state.models.find(model => model.id === turn.teacherModelId);
  if (!teacher || !teacher.enabled || !providerIsEnabled(teacher.provider)) {
    turn.status = "错误：答案模型已停用";
    turn.phase = "error";
    scheduleAnswerPaint(chatId, synthesisWindowId, true);
    save();
    return maybeStartSynthesis(chatId);
  }

  const prompt = buildSynthesisPrompt(chat, turn);
  turn.content = prompt;
  turn.status = teacher.thinking ? "思考中" : "输出中";
  turn.phase = teacher.thinking ? "thinking" : "output";
  turn.usage = {
    read: estimateTokenCount(prompt),
    think: 0,
    output: 0,
    total: 0,
    exact: false
  };

  const requestId = uid();
  state.running[requestId] = {
    chatId,
    modelId: synthesisWindowId,
    turnId: turn.id,
    kind: "synthesis",
    teacherModelId: teacher.id
  };
  scheduleAnswerPaint(chatId, synthesisWindowId, true);
  window.askManyApi.start({
    requestId,
    model: teacher,
    prompt,
    messages: [{ role: "user", content: prompt }],
    settings: { ...state.settings, webSearch: false }
  }).catch(error => {
    turn.status = `错误：${error.message || error}`;
    turn.phase = "error";
    delete state.running[requestId];
    save();
    scheduleAnswerPaint(chatId, synthesisWindowId, true);
    maybeStartSynthesis(chatId);
  });
}

function buildSynthesisPrompt(chat, synthesisTurn) {
  const sources = (synthesisTurn.sourceTurns || []).map((source, index) => {
    const model = state.models.find(item => item.id === source.modelId);
    const turn = chat.answers?.[source.modelId]?.turns?.find(item => item.id === source.turnId);
    const name = model ? `${model.label} / ${model.model}` : `模型 ${index + 1}`;
    const answer = turn?.text?.trim() || `[${turn?.status || "未返回有效内容"}]`;
    return `### ${name}\n${answer}`;
  }).join("\n\n");
  return `你是本轮的答案模型。请只根据下方问题与各模型的回答完成归纳，不要虚构未提供的信息。\n\n` +
    `原始问题：\n${synthesisTurn.prompt || chat.prompt || ""}\n\n` +
    `各模型回答：\n${sources}\n\n` +
    `请严格使用以下结构输出：\n` +
    `## 各模型观点\n逐一说明每个模型给出的答案或核心观点。\n\n` +
    `## 综合分析\n归纳共识、分歧、证据强弱与仍不确定的部分。\n\n` +
    `## 最终建议\n结合全部回答，给出清晰、可执行的综合意见。`;
}

function conversationMessages(answer) {
  const messages = [];
  for (const turn of answer.turns || []) {
    if (turn.content || turn.prompt) messages.push({ role: "user", content: turn.content || turn.prompt });
    if (turn.text?.trim()) messages.push({ role: "assistant", content: turn.text });
  }
  return fitMessagesToContext(messages, state.settings.contextLength || 128000);
}

function fitMessagesToContext(messages, tokenLimit) {
  const characterBudget = Math.max(1000, Math.min(1000000, Number(tokenLimit) || 128000)) * 4;
  const selected = [];
  let used = 0;
  for (let index = messages.length - 1; index >= 0; index -= 1) {
    const message = messages[index];
    const content = String(message.content || "");
    if (used + content.length <= characterBudget) {
      selected.unshift(message);
      used += content.length;
      continue;
    }
    if (!selected.length) {
      selected.unshift({ ...message, content: content.slice(-characterBudget) });
    }
    break;
  }
  while (selected[0]?.role === "assistant") selected.shift();
  return selected.length ? selected : messages.slice(-1);
}

async function openModelContinue(modelId) {
  const chat = currentChat();
  if (!chat) return toast("请先开始一轮新对话");
  if (isModelRunning(chat.id, modelId)) return toast("模型仍在回答，请稍后继续");
  const previousModelId = state.continueComposerModelId;
  if (previousModelId && previousModelId !== modelId) {
    await animatePopupExit($(`.answer[data-id="${CSS.escape(previousModelId)}"] .model-continue-composer`));
  }
  state.continueComposerModelId = modelId;
  save();
  if (previousModelId && previousModelId !== modelId) syncModelContinueComposer(previousModelId);
  syncModelContinueComposer(modelId);
  requestAnimationFrame(() => {
    const input = $(`[data-model-continue-input][data-id="${modelId}"]`);
    input?.focus();
    input?.setSelectionRange(input.value.length, input.value.length);
  });
}

async function closeModelContinue(modelId, clear = false) {
  await animatePopupExit($(`.answer[data-id="${CSS.escape(modelId)}"] .model-continue-composer`));
  if (state.continueComposerModelId === modelId) state.continueComposerModelId = "";
  if (clear) delete state.continueDrafts[modelId];
  save();
  syncModelContinueComposer(modelId);
}

function syncModelContinueComposer(modelId) {
  const card = $(`.answer[data-id="${CSS.escape(modelId)}"]`);
  if (!card) return;
  $(".model-continue-composer", card)?.remove();
  const isOpen = state.continueComposerModelId === modelId;
  card.classList.toggle("composing", isOpen);
  if (isOpen) {
    const footer = $("[data-answer-footer]", card);
    footer?.insertAdjacentHTML("beforebegin", modelContinueComposerHtml(modelId));
    bindContinueInput($(`[data-model-continue-input][data-id="${CSS.escape(modelId)}"]`, card));
  }
  paintAnswerCard(state.activeChatId, modelId);
}

async function continueConversation(modelId = "", promptOverride = "") {
  const chat = currentChat();
  if (!chat) return toast("请先开始一轮新对话");
  const rawPrompt = (modelId ? promptOverride : state.draft || "").trim();
  const route = modelId
    ? { prompt: rawPrompt, models: state.models.filter(model => model.id === modelId) }
    : resolveMentionRouting(rawPrompt, enabledModels());
  const promptText = route.prompt;
  if (!promptText) return toast(modelId ? "先输入要继续追问的内容" : "先在中间输入要继续追问的内容");

  const targets = route.models;
  const ready = targets.filter(model => !isModelRunning(chat.id, model.id));
  if (!ready.length) return toast("模型仍在回答，请稍后继续");

  const fullPrompt = modelId ? promptText : buildPrompt(promptText);
  if (modelId) {
    await animatePopupExit($(`.answer[data-id="${CSS.escape(modelId)}"] .model-continue-composer`));
    state.continueComposerModelId = "";
    delete state.continueDrafts[modelId];
    syncModelContinueComposer(modelId);
  } else {
    state.draft = "";
    state.mentionOpen = false;
    state.attachments = [];
    state.centerComposerOpen = false;
  }
  const sourceTurns = ready.map(model => {
    const started = startModelTurn(chat, model, promptText, fullPrompt);
    return { modelId: model.id, turnId: started.turn.id };
  });
  if (!modelId) prepareSynthesisTurn(chat, promptText, sourceTurns);
  save();
  if (modelId) return paintAnswerCard(chat.id, modelId);
  render();
}

function buildPrompt(text) {
  if (!state.attachments.length) return text;
  const parts = state.attachments.map(file => `\n\n[附件: ${file.name}]\n${file.text.slice(0, 12000)}`);
  return `${text}${parts.join("")}`;
}

function handleChunk(payload) {
  const run = state.running[payload.requestId];
  if (!run) return;

  const chat = state.chats.find(item => item.id === run.chatId);
  const record = run.kind === "synthesis" ? chat?.synthesis : chat?.answers?.[run.modelId];
  const answer = record?.turns?.find(turn => turn.id === run.turnId) || latestAnswerTurn(record);
  if (!answer) return;

  if (payload.type === "delta") {
    answer.text += payload.text || "";
    answer.phase = "output";
    answer.status = "输出中";
    updateEstimatedTurnUsage(answer);
  }
  if (payload.type === "thinking") {
    answer.thinking += payload.text || "";
    answer.phase = "thinking";
    answer.status = "思考中";
    updateEstimatedTurnUsage(answer);
  }
  if (payload.type === "usage") {
    mergeTurnUsage(answer, payload.usage || {});
  }
  if (payload.type === "status") {
    answer.status = payload.text || "输出中";
    if (answer.status === "联网搜索中") answer.phase = "searching";
    if (answer.status === "思考中") answer.phase = "thinking";
    if (answer.status === "输出中") answer.phase = "output";
  }
  if (payload.type === "error") {
    answer.status = `错误：${payload.text}`;
    answer.phase = "error";
    delete state.running[payload.requestId];
  }
  if (payload.type === "stopped") {
    answer.status = "已停止";
    answer.phase = "stopped";
    delete state.running[payload.requestId];
  }
  if (payload.type === "done") {
    answer.status = "完成";
    answer.phase = "done";
    delete state.running[payload.requestId];
  }
  const terminal = ["error", "stopped", "done"].includes(payload.type);
  scheduleAnswerPaint(run.chatId, run.modelId, terminal);
  if (terminal) {
    if (streamSaveTimer) clearTimeout(streamSaveTimer);
    streamSaveTimer = null;
    save();
    maybeStartSynthesis(run.chatId);
  } else {
    scheduleStreamSave();
  }
}

function updateEstimatedTurnUsage(turn) {
  const usage = normalizeTurnUsage(turn);
  usage.think = estimateTokenCount(turn.thinking || "");
  usage.output = estimateTokenCount(turn.text || "");
  usage.total = usage.think + usage.output;
  usage.exact = false;
  return usage;
}

function mergeTurnUsage(turn) {
  return updateEstimatedTurnUsage(turn);
}

function scheduleStreamSave() {
  if (streamSaveTimer) return;
  streamSaveTimer = setTimeout(() => {
    streamSaveTimer = null;
    save();
  }, 800);
}

function scheduleAnswerPaint(chatId, modelId, immediate = false) {
  const key = `${chatId}::${modelId}`;
  if (immediate) {
    answerPaintQueue.delete(key);
    paintAnswerCard(chatId, modelId);
    syncCenterReadTokens();
    return;
  }
  answerPaintQueue.set(key, { chatId, modelId });
  if (answerPaintTimer || answerPaintFrame) return;
  const delay = { low: 100, medium: 68, high: 46 }[state.settings.motion] || 68;
  answerPaintTimer = setTimeout(() => {
    answerPaintTimer = null;
    answerPaintFrame = requestAnimationFrame(() => {
      answerPaintFrame = null;
      const jobs = [...answerPaintQueue.values()];
      answerPaintQueue.clear();
      for (const job of jobs) paintAnswerCard(job.chatId, job.modelId);
      syncCenterReadTokens();
    });
  }, delay);
}

function paintAnswerCard(chatId, modelId) {
  if (state.activeChatId !== chatId) return;
  const card = $(`.answer[data-id="${CSS.escape(modelId)}"]`);
  const chat = currentChat();
  const synthesis = modelId === synthesisWindowId;
  const record = synthesis ? chat?.synthesis : chat?.answers?.[modelId];
  const answer = latestAnswerTurn(record);
  if (!card || !answer) return;

  const running = isModelRunning(chatId, modelId);
  const model = state.models.find(item => item.id === (synthesis ? answer.teacherModelId : modelId));
  const status = answer.status || "输出中";
  const composerOpen = state.continueComposerModelId === modelId;
  card.classList.toggle("is-running", running);
  card.classList.toggle("composing", composerOpen);
  const statusNode = $("[data-answer-status]", card);
  if (statusNode) {
    const statusText = `${record?.turns?.length > 1 ? `第 ${record.turns.length} 轮 · ` : ""}${status}`;
    const statusClass = `status-pill ${answerStatusClass(status, running)}`;
    if (statusNode.textContent !== statusText) statusNode.textContent = statusText;
    if (statusNode.className !== statusClass) statusNode.className = statusClass;
  }

  const body = $("[data-answer-body]", card);
  if (body) updateMarkdownElement(body, answer.text || "", !running);
  const tokenNode = $("[data-token-usage]", card);
  updateTokenUsageElement(tokenNode, answer);
  const thinkingWrap = $("[data-answer-thinking-wrap]", card);
  const thinkingBody = $("[data-answer-thinking]", card);
  if (thinkingWrap && thinkingBody) {
    thinkingWrap.hidden = !answerThinkingVisible(model, answer, running);
    const thinkingLabel = $("[data-answer-thinking-label]", thinkingWrap);
    if (thinkingLabel) thinkingLabel.textContent = answerThinkingLabel(answer, running);
    updateMarkdownElement(thinkingBody, answer.thinking || "", !running);
  }

  const footer = $("[data-answer-footer]", card);
  if (footer) {
    const footerHtml = synthesis
      ? synthesisFooterHtml(answer, running, card.classList.contains("hidden-card"))
      : answerFooterHtml(modelId, answer, record, running, card.classList.contains("hidden-card"), composerOpen);
    const footerKey = [
      synthesis ? "synthesis" : modelId,
      running,
      Boolean(answer.text?.trim()),
      card.classList.contains("hidden-card"),
      composerOpen,
      Boolean(model?.thinking),
      synthesis ? false : modelWebSearchEnabled(model)
    ].join("|");
    if (footer.dataset.renderKey !== footerKey) {
      footer.innerHTML = footerHtml;
      footer.dataset.renderKey = footerKey;
      requestAnimationFrame(() => syncAnswerFooterScale(footer));
    }
  }
}

function answerStatusClass(status, running) {
  if (/缺少|错误|失败|停止/.test(status)) return "bad";
  if (running) return "running";
  if (status === "完成") return "done";
  return "idle";
}

function updateMarkdownElement(element, value, shouldRenderMath = true) {
  const text = String(value || "");
  const cached = markdownElementCache.get(element);
  if (cached?.text === text && (!shouldRenderMath || cached.mathRendered)) return;
  const nearBottom = element.scrollHeight - element.scrollTop - element.clientHeight < 36;
  if (cached?.text !== text) {
    element.innerHTML = text.trim() ? renderMarkdown(text) : "";
    markdownElementCache.set(element, { text, mathRendered: false });
  }
  if (shouldRenderMath) {
    renderMathElement(element);
    markdownElementCache.set(element, { text, mathRendered: true });
  }
  if (nearBottom) element.scrollTop = element.scrollHeight;
}

function renderMarkdown(raw) {
  const text = normalizeModelMarkdown(raw);
  if (!text.trim()) return "";
  if (!window.marked?.parse || !window.DOMPurify?.sanitize) {
    return `<p>${esc(text).replace(/\n/g, "<br>")}</p>`;
  }

  const mathSegments = [];
  const protectedText = text.replace(
    /\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?!\$)(?:\\.|[^$\n])+\$/g,
    expression => {
      const token = `ASKMANYMATH${mathSegments.length}TOKEN`;
      mathSegments.push({ token, expression });
      return token;
    }
  );
  const parsed = window.marked.parse(protectedText, { gfm: true, breaks: true });
  let clean = window.DOMPurify.sanitize(parsed, { USE_PROFILES: { html: true } });
  for (const { token, expression } of mathSegments) {
    clean = clean.split(token).join(esc(expression));
  }
  return clean;
}

function normalizeModelMarkdown(raw) {
  let text = String(raw ?? "");
  const boxedEnvironment = /(?:\$\$|\\\[)?\s*\\boxed\s*\{\s*\\begin\{(array|aligned|gathered)\}(?:\{[^}\r\n]*\})?([\s\S]*?)\\end\{\1\}\s*\}\s*(?:\$\$|\\\])?/g;
  const delimitedEnvironment = /(?:\$\$|\\\[)\s*\\begin\{(array|aligned|gathered)\}(?:\{[^}\r\n]*\})?([\s\S]*?)\\end\{\1\}\s*(?:\$\$|\\\])/g;

  text = text.replace(boxedEnvironment, (full, environment, body) => {
    return latexCodeEnvironmentToFence(full, body) || full;
  });
  text = text.replace(delimitedEnvironment, (full, environment, body) => {
    return latexCodeEnvironmentToFence(full, body) || full;
  });
  return text;
}

function latexCodeEnvironmentToFence(full, body) {
  const source = String(full || "");
  const codeSignals = /#include|iostream|\bint\s+main\b|\busing\s+namespace\b|\bstd::|\b(?:cin|cout)\b|console\.(?:log|write)|public\s+static\s+void\s+main|\bdef\s+\w+\s*\(|\breturn\b|<\/?[a-z][^>]*>/i;
  if (!/\\(?:texttt|mathtt)\s*\{/.test(source) || !codeSignals.test(source)) return "";

  const rows = String(body || "")
    .split(/\\\\(?:\[[^\]]*\])?\s*(?=\\(?:texttt|mathtt)|\r?\n|$)/)
    .map(row => row
      .replace(/^\s*&?\s*/, "")
      .replace(/\\(?:texttt|mathtt)\s*\{/g, "")
      .replace(/\}\s*$/, "")
      .replace(/\\(?:qquad|quad)\b/g, "  ")
      .replace(/\\([#{}_$%&])/g, "$1")
      .replace(/\\textless\b/g, "<")
      .replace(/\\textgreater\b/g, ">")
      .replace(/\\ /g, " ")
      .trim())
    .filter(Boolean);

  if (!rows.length) return "";
  const code = rows.join("\n");
  const language = /#include|iostream|\bstd::|\b(?:cin|cout)\b|\bint\s+main\b/i.test(code)
    ? "cpp"
    : /\bdef\s+\w+\s*\(|\bimport\s+\w+/i.test(code)
      ? "python"
      : /console\.(?:log|write)|\b(?:const|let|var)\s+\w+/i.test(code)
        ? "javascript"
        : "";
  return `\n\n\`\`\`${language}\n${code}\n\`\`\`\n\n`;
}

function renderMathContent() {
  if (typeof window.renderMathInElement !== "function") return;
  if (mathRenderFrame) cancelAnimationFrame(mathRenderFrame);
  mathRenderFrame = requestAnimationFrame(() => {
    mathRenderFrame = null;
    $$(".md").forEach(renderMathElement);
  });
}

function renderMathElement(element) {
  if (!element || typeof window.renderMathInElement !== "function") return;
  window.renderMathInElement(element, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "\\[", right: "\\]", display: true },
      { left: "\\(", right: "\\)", display: false },
      { left: "$", right: "$", display: false }
    ],
    throwOnError: false,
    errorColor: "currentColor",
    strict: "ignore"
  });
}

function toast(message) {
  const box = $("#toast");
  if (!box) return;
  const item = document.createElement("div");
  item.textContent = message;
  box.appendChild(item);
  setTimeout(async () => {
    await animatePopupExit(item);
    item.remove();
  }, 1600);
}

function pickFiles() {
  $("#fileInput")?.click();
}

async function handleFiles(fileList) {
  const files = [...fileList];
  if (!files.length) return;
  for (const file of files) {
    const text = await file.text().catch(() => "[无法把这个文件读取为文本]");
    state.attachments.push({ name: file.name, text });
  }
  save();
  render();
  toast(`已添加 ${files.length} 个文件`);
}

function modelFromTemplate(provider, modelName, enabled = true, apiKey = "") {
  const template = providerTemplates[provider] || providerTemplates.custom;
  return {
    id: uid(),
    provider,
    label: template.label,
    baseUrl: template.baseUrl,
    model: modelName || "",
    apiKey,
    enabled,
    thinking: provider !== "ollama"
  };
}

function keyForProvider(provider) {
  return state?.providerConfigs?.[provider]?.apiKey || state?.models?.find(model => model.provider === provider && model.apiKey)?.apiKey || "";
}

function useCatalog(button) {
  activateProviderModel(button.dataset.provider, button.dataset.model);
  save();
  refreshProviderManager();
}

function addCustomModel() {
  const draft = state.customDraft;
  if (!draft.label.trim()) return toast("先填写显示名称");
  if (!draft.model.trim()) return toast("先填写模型名");
  if (!draft.baseUrl.trim()) return toast("先填写 API 地址");

  state.models.push({
    id: uid(),
    provider: "custom",
    label: draft.label.trim(),
    baseUrl: draft.baseUrl.trim(),
    model: draft.model.trim(),
    apiKey: draft.apiKey,
    enabled: true,
    thinking: Boolean(draft.thinking)
  });
  state.customDraft = { ...defaultState().customDraft };
  state.catalogCollapsed.active = false;
  save();
  refreshProviderManager();
}

function favoriteKey(item) {
  return `${item.provider}::${item.model}`;
}

function isFavorite(rawItem) {
  if (!rawItem?.provider || !rawItem?.model) return false;
  return state.favorites.some(favorite => favoriteKey(favorite) === favoriteKey(rawItem));
}

function toggleFavorite(button) {
  const item = {
    provider: button.dataset.provider,
    model: button.dataset.model,
    label: button.dataset.label,
    baseUrl: button.dataset.baseUrl,
    note: providerTemplates[button.dataset.provider]?.note || ""
  };
  const key = favoriteKey(item);
  if (state.favorites.some(favorite => favoriteKey(favorite) === key)) {
    state.favorites = state.favorites.filter(favorite => favoriteKey(favorite) !== key);
  } else {
    state.favorites.push(item);
  }
  save();
  refreshProviderManager({ refreshPicker: Boolean(state.modelPickerProvider) });
}

function activateProviderModel(provider, modelName) {
  const template = providerTemplates[provider] || providerTemplates.custom;
  if (!provider || !modelName) return;

  let model = state.models.find(item => item.provider === provider && item.model === modelName);
  if (model) {
    model.enabled = true;
    model.baseUrl = providerBaseUrl(provider);
    model.apiKey = providerApiKey(provider);
    model.label = template.label;
    return;
  }

  state.models.push({
    id: uid(),
    provider,
    label: template.label,
    baseUrl: providerBaseUrl(provider),
    model: modelName,
    apiKey: providerApiKey(provider),
    enabled: true,
    thinking: provider !== "ollama"
  });
}

function hideProviderModel(provider, modelName) {
  const model = state.models.find(item => item.provider === provider && item.model === modelName);
  if (model) model.enabled = false;
}

function openModelContextMenu(event, row) {
  const provider = row?.dataset.provider;
  const modelName = row?.dataset.model;
  if (!provider || !modelName) return;
  event.preventDefault();
  closeModelContextMenu(true);
  const menu = document.createElement("section");
  menu.className = "model-context-menu no-select";
  menu.innerHTML = `
    <div><b>${esc(modelName)}</b><span>${esc(providerTemplates[provider]?.label || provider)}</span></div>
    <button class="context-delete" data-act="delete-provider-model" data-provider="${esc(provider)}" data-model="${esc(modelName)}">删除模型</button>`;
  $("#app").append(menu);
  const menuWidth = 210;
  const menuHeight = 90;
  menu.style.left = `${clamp(event.clientX, 8, window.innerWidth - menuWidth - 8)}px`;
  menu.style.top = `${clamp(event.clientY, 50, window.innerHeight - menuHeight - 8)}px`;
}

async function closeModelContextMenu(immediate = false) {
  const menu = $(".model-context-menu");
  if (!menu) return;
  if (!immediate) await animatePopupExit(menu);
  menu.remove();
}

function deleteProviderModel(provider, modelName) {
  const removed = state.models.filter(model => model.provider === provider && model.model === modelName);
  if (!removed.length) return closeModelContextMenu(true);
  const removedIds = new Set(removed.map(model => model.id));
  for (const [requestId, run] of Object.entries(state.running)) {
    if (!removedIds.has(run.modelId) && !removedIds.has(run.teacherModelId)) continue;
    window.askManyApi.abort(requestId);
    delete state.running[requestId];
  }
  state.models = state.models.filter(model => !removedIds.has(model.id));
  if (removedIds.has(state.answerModelId)) state.answerModelId = "";
  state.favorites = state.favorites.filter(item => !(item.provider === provider && item.model === modelName));
  for (const id of removedIds) {
    delete state.layouts[id];
    delete state.continueDrafts[id];
  }
  for (const chat of state.chats) {
    chat.hiddenWindowIds = (chat.hiddenWindowIds || []).filter(id => !removedIds.has(id));
    for (const id of removedIds) delete chat.answers?.[id];
  }
  if (removedIds.has(state.continueComposerModelId)) state.continueComposerModelId = "";
  closeModelContextMenu(true);
  save();
  refreshProviderManager({ refreshPicker: Boolean(state.modelPickerProvider) });
  refreshTopPopoverControls();
  toast("模型已删除");
}

function toggleProviderModel(provider, modelName) {
  const existing = state.models.find(item => item.provider === provider && item.model === modelName);
  if (existing?.enabled && existing.id === state.answerModelId) state.answerModelId = "";
  if (existing?.enabled) hideProviderModel(provider, modelName);
  else activateProviderModel(provider, modelName);
  save();
  refreshProviderManager();
  refreshTopPopoverControls();
}

function togglePickerModel(provider, modelName) {
  const existing = state.models.find(item => item.provider === provider && item.model === modelName);
  if (existing) {
    if (existing.id === state.answerModelId) state.answerModelId = "";
    state.models = state.models.filter(item => item !== existing);
  } else {
    activateProviderModel(provider, modelName);
  }
  save();
  refreshProviderManager({ refreshPicker: true });
  refreshTopPopoverControls();
}

function toggleModelThinking(provider, modelName) {
  let model = state.models.find(item => item.provider === provider && item.model === modelName);
  if (!model) {
    activateProviderModel(provider, modelName);
    model = state.models.find(item => item.provider === provider && item.model === modelName);
  }
  if (model) model.thinking = !model.thinking;
  save();
  refreshProviderManager({ refreshPicker: Boolean(state.modelPickerProvider) });
}

function addManualModel(provider) {
  const modelName = (state.modelDrafts[provider] || "").trim();
  if (!modelName) return toast("先输入模型名");
  const detailScroll = $(".provider-detail")?.scrollTop || 0;
  const modelScroll = $(".model-box")?.scrollTop || 0;
  state.selectedProvider = provider;
  activateProviderModel(provider, modelName);
  state.modelDrafts[provider] = "";
  save();
  refreshProviderDetail(false);
  const restorePosition = () => {
    const detail = $(".provider-detail");
    const modelBox = $(".model-box");
    if (detail) detail.scrollTop = detailScroll;
    if (modelBox) modelBox.scrollTop = modelScroll;
  };
  restorePosition();
  requestAnimationFrame(restorePosition);
  const navCount = $(".model-entry b");
  if (navCount) navCount.textContent = enabledModels().length;
  refreshTopPopoverControls();
  toast("模型已添加");
}

function resetProviderBase(provider) {
  providerConfig(provider).baseUrl = providerTemplates[provider]?.baseUrl || "";
  for (const model of state.models.filter(item => item.provider === provider)) model.baseUrl = providerConfig(provider).baseUrl;
  save();
  refreshProviderDetail();
}

function openUrl(url) {
  if (!url) return;
  window.open(url, "_blank", "noopener,noreferrer");
}

async function fetchServerModels(providerOverride) {
  const provider = providerOverride || state.selectedProvider || state.serverProvider || "openrouter";
  const template = providerTemplates[provider] || providerTemplates.openrouter;
  const baseUrl = providerBaseUrl(provider);

  state.fetchingModels = true;
  state.serverProvider = provider;
  state.modelPickerProvider = provider;
  state.serverModels = state.serverModels.filter(item => item.provider !== provider);
  for (const key of Object.keys(state.healthTests)) {
    if (key.startsWith(`${provider}::`)) delete state.healthTests[key];
  }
  state.serverMessage = "正在连接服务商...";
  refreshModelPicker();

  try {
    if (!baseUrl) throw new Error("请先填写 API 地址");
    const result = await window.askManyApi.listModels({
      provider,
      baseUrl,
      apiKey: providerApiKey(provider)
    });
    if (!result?.ok) throw new Error(result?.error || "获取失败");

    const current = [...new Set(result.models || [])].map(model => ({
      provider,
      model,
      label: template.label,
      baseUrl,
      note: "服务器返回"
    }));
    state.serverModels = [...state.serverModels, ...current];
    state.serverMessage = current.length ? `已获取 ${current.length} 个模型` : "服务器没有返回模型";
  } catch (error) {
    state.serverMessage = `获取失败：${error.message || error}`;
  } finally {
    state.fetchingModels = false;
    save();
    refreshModelPicker();
  }
}

async function closeModelPicker() {
  const provider = state.modelPickerProvider;
  await animatePopupExit($(".model-picker-layer"));
  state.modelPickerProvider = "";
  state.serverModels = state.serverModels.filter(item => item.provider !== provider);
  state.serverMessage = "";
  state.fetchingModels = false;
  save();
  refreshModelPicker();
}

async function stopAll() {
  const runningEntries = Object.entries(state.running);
  await Promise.all(runningEntries.map(([requestId]) => window.askManyApi.abort(requestId)));
  state.running = {};

  const chat = currentChat();
  if (chat) {
    for (const [modelId, record] of Object.entries(chat.answers)) {
      const answer = latestAnswerTurn(record);
      if (!answer) continue;
      if (answer.status !== "完成") {
        answer.status = "已停止";
        answer.phase = "stopped";
      }
      paintAnswerCard(chat.id, modelId);
    }
    for (const synthesis of chat.synthesis?.turns || []) {
      if (synthesis.status !== "完成") {
        synthesis.status = "已停止";
        synthesis.phase = "stopped";
        synthesis.started = true;
      }
    }
    const synthesis = latestAnswerTurn(chat.synthesis);
    if (synthesis) {
      synthesis.phase = synthesis.status === "完成" ? "done" : "stopped";
      paintAnswerCard(chat.id, synthesisWindowId);
    }
  }

  save();
  const stopButton = $("[data-act='stop-all']");
  if (stopButton) stopButton.disabled = true;
}

async function stopModel(modelId) {
  const chat = currentChat();
  if (!chat || !modelId) return;
  const requests = Object.entries(state.running)
    .filter(([, run]) => run.chatId === chat.id && run.modelId === modelId)
    .map(([requestId]) => requestId);
  if (!requests.length) return;
  await Promise.all(requests.map(requestId => window.askManyApi.abort(requestId)));
  for (const requestId of requests) delete state.running[requestId];
  const answer = latestAnswerTurn(modelId === synthesisWindowId ? chat.synthesis : chat.answers?.[modelId]);
  if (answer && answer.status !== "完成") {
    answer.status = "已停止";
    answer.phase = "stopped";
  }
  save();
  paintAnswerCard(chat.id, modelId);
  if (modelId !== synthesisWindowId) maybeStartSynthesis(chat.id);
}

async function clearCurrentChat() {
  const chat = currentChat();
  if (!chat) return;
  const requests = Object.entries(state.running)
    .filter(([, run]) => run.chatId === chat.id)
    .map(([requestId]) => requestId);
  await Promise.all(requests.map(requestId => window.askManyApi.abort(requestId)));
  for (const requestId of requests) delete state.running[requestId];
  state.chats = state.chats.filter(item => item.id !== chat.id);
  state.activeChatId = null;
  state.draft = "";
  state.attachments = [];
  state.continueComposerModelId = "";
  state.continueDrafts = {};
  save();
  render();
}

async function copyAnswer(modelId) {
  const chat = currentChat();
  const synthesis = modelId === synthesisWindowId;
  const record = synthesis ? chat?.synthesis : chat?.answers?.[modelId];
  const turn = latestAnswerTurn(record);
  const model = state.models.find(item => item.id === (synthesis ? turn?.teacherModelId : modelId));
  const text = turn?.text || "";
  if (!text.trim()) return;
  await navigator.clipboard.writeText(`${synthesis ? "综合答案" : model?.label || "AI"}\n${text}`);
  toast("已复制");
}

function pinNodeToPixels(node) {
  const board = $("#orbit");
  const boardRect = board.getBoundingClientRect();
  const rect = node.getBoundingClientRect();
  const scale = state.canvasView.scale || 1;
  const left = (rect.left - boardRect.left) / scale;
  const top = (rect.top - boardRect.top) / scale;
  const width = rect.width / scale;
  const height = rect.height / scale;
  node.style.left = `${left}px`;
  node.style.top = `${top}px`;
  node.style.width = `${width}px`;
  node.style.height = `${height}px`;
  node.style.transform = "none";
  return { board, boardRect, rect, scale, left, top, width, height };
}

function writeLayoutFromNode(node) {
  const board = $("#orbit");
  if (!board || !node?.dataset.dragId) return;
  const boardRect = board.getBoundingClientRect();
  const nodeRect = node.getBoundingClientRect();
  const scale = state.canvasView.scale || 1;
  state.layouts[node.dataset.dragId] = {
    left: Math.round((nodeRect.left - boardRect.left) / scale),
    top: Math.round((nodeRect.top - boardRect.top) / scale),
    width: Math.round(nodeRect.width / scale),
    height: Math.round(nodeRect.height / scale)
  };
}

function beginResize(event, handle) {
  const node = handle.closest(".node[data-drag-id]");
  if (!node) return;
  bringWorkspaceWindowToFront(node.dataset.dragId, node);
  const pinned = pinNodeToPixels(node);
  pointerJob = {
    type: "resize",
    node,
    direction: handle.dataset.resize,
    boardRect: pinned.boardRect,
    scale: pinned.scale,
    startX: event.clientX,
    startY: event.clientY,
    left: pinned.left,
    top: pinned.top,
    width: pinned.width,
    height: pinned.height
  };
  beginPointerIsolation();
  event.preventDefault();
  node.setPointerCapture?.(event.pointerId);
}

function beginDrag(event, handle) {
  if (event.target.closest("button, input, textarea, select, a, label, summary, [contenteditable='true']")) return;
  const node = handle.closest(".node[data-drag-id]");
  if (!node) return;
  bringWorkspaceWindowToFront(node.dataset.dragId, node);
  const pinned = pinNodeToPixels(node);
  beginPointerIsolation();
  node.classList.add("window-dragging");
  pointerJob = {
    type: "drag",
    node,
    boardRect: pinned.boardRect,
    scale: pinned.scale,
    offsetX: (event.clientX - pinned.rect.left) / pinned.scale,
    offsetY: (event.clientY - pinned.rect.top) / pinned.scale
  };
  event.preventDefault();
  node.setPointerCapture?.(event.pointerId);
}

function beginCanvasPan(event, canvas) {
  const viewport = canvas.closest(".orbit-scroll");
  if (!viewport) return;
  canvasPanJob = {
    viewport,
    startX: event.clientX,
    startY: event.clientY,
    x: state.canvasView.x,
    y: state.canvasView.y
  };
  beginPointerIsolation();
  viewport.classList.add("canvas-panning");
  event.preventDefault();
  canvas.setPointerCapture?.(event.pointerId);
}

function applyCanvasView() {
  const board = $("#orbit");
  if (board) board.style.transform = `translate3d(${state.canvasView.x}px,${state.canvasView.y}px,0) scale(${state.canvasView.scale})`;
  const viewport = $("[data-canvas-viewport]");
  if (viewport) {
    viewport.style.setProperty("--canvas-grid-size", `${30 * state.canvasView.scale}px`);
    viewport.style.setProperty("--canvas-grid-x", `${state.canvasView.x}px`);
    viewport.style.setProperty("--canvas-grid-y", `${state.canvasView.y}px`);
  }
  const zoom = $(".canvas-zoom");
  const percent = Math.round(state.canvasView.scale * 100);
  if (zoom) zoom.textContent = `${percent}%`;
  const slider = $("[data-role='canvas-zoom']");
  if (slider && document.activeElement !== slider) {
    slider.value = percent;
    syncRangeProgress(slider);
  }
}

function zoomCanvasAt(clientX, clientY, deltaY) {
  const viewport = $("[data-canvas-viewport]");
  if (!viewport) return;
  const rect = viewport.getBoundingClientRect();
  const oldScale = state.canvasView.scale || 1;
  const factor = Math.exp(-deltaY * 0.0015);
  const newScale = clamp(oldScale * factor, 0.18, 2.5);
  const localX = clientX - rect.left;
  const localY = clientY - rect.top;
  const worldX = (localX - state.canvasView.x) / oldScale;
  const worldY = (localY - state.canvasView.y) / oldScale;
  state.canvasView.x = localX - worldX * newScale;
  state.canvasView.y = localY - worldY * newScale;
  state.canvasView.scale = newScale;
  applyCanvasView();
  scheduleCanvasViewSave();
}

function setCanvasScale(rawScale) {
  const viewport = $("[data-canvas-viewport]");
  const oldScale = state.canvasView.scale || 1;
  const newScale = clamp(Number(rawScale) || oldScale, 0.18, 2.5);
  if (!viewport) {
    state.canvasView.scale = newScale;
    return applyCanvasView();
  }
  const rect = viewport.getBoundingClientRect();
  const localX = rect.width / 2;
  const localY = rect.height / 2;
  const worldX = (localX - state.canvasView.x) / oldScale;
  const worldY = (localY - state.canvasView.y) / oldScale;
  state.canvasView.x = localX - worldX * newScale;
  state.canvasView.y = localY - worldY * newScale;
  state.canvasView.scale = newScale;
  applyCanvasView();
  scheduleCanvasViewSave();
}

let canvasSaveTimer = null;
function scheduleCanvasViewSave() {
  if (canvasSaveTimer) clearTimeout(canvasSaveTimer);
  canvasSaveTimer = setTimeout(() => {
    canvasSaveTimer = null;
    save();
  }, 160);
}

function resetCanvasView() {
  state.canvasView = { x: 0, y: 0, scale: 1 };
  save();
  applyCanvasView();
}

function beginLiquidDrag(event, control) {
  liquidDragJob = { control };
  beginPointerIsolation();
  control.classList.add("dragging");
  updateLiquidFromPointer(event.clientX, control);
  event.preventDefault();
  control.setPointerCapture?.(event.pointerId);
}

function updateLiquidFromPointer(clientX, control) {
  const buttons = $$(`button[data-key]`, control);
  if (!buttons.length) return;
  const rect = control.getBoundingClientRect();
  const position = clamp(clientX - rect.left, 0, Math.max(1, rect.width - 1));
  const index = clamp(Math.floor((position / rect.width) * buttons.length), 0, buttons.length - 1);
  const button = buttons[index];
  if (state.settings[button.dataset.key] !== button.dataset.value) {
    applyLiquidSetting(button.dataset.key, button.dataset.value);
  }
}

function historyDropTargetAt(clientX, clientY) {
  const target = document.elementFromPoint(clientX, clientY)?.closest?.("[data-history-folder-drop]");
  return target && $(".history-list")?.contains(target) ? target : null;
}

function updateHistoryDropTarget(target) {
  document.querySelectorAll("[data-history-folder-drop].drag-over").forEach(item => {
    if (item !== target) item.classList.remove("drag-over");
  });
  target?.classList.add("drag-over");
}

function updateHistoryPointerDrag(event) {
  const job = historyPointerDrag;
  if (!job) return false;
  if (!job.active && Math.hypot(event.clientX - job.startX, event.clientY - job.startY) >= 6) {
    job.active = true;
    document.body.classList.add("history-organizing");
    job.element?.classList.add("history-dragging");
    window.getSelection?.()?.removeAllRanges();
  }
  if (job.active) {
    updateHistoryDropTarget(historyDropTargetAt(event.clientX, event.clientY));
    event.preventDefault();
  }
  return true;
}

function moveHistoryChatToFolder(chatId, folderId) {
  const chat = state.chats.find(item => String(item.id) === String(chatId));
  if (!chat || chat.folderId === folderId) return false;
  chat.folderId = folderId;
  const folder = state.historyFolders.find(item => item.id === folderId);
  if (folder) folder.collapsed = false;
  state.selectedHistoryFolderId = folder?.id || "";
  save();
  refreshHistoryList();
  syncHistoryHeaderActions();
  toast(folder ? `已移入 ${folder.name}` : "已移到未归档");
  return true;
}

function clearHistoryDragState() {
  historyPointerDrag?.element?.classList.remove("history-dragging");
  updateHistoryDropTarget(null);
  document.body.classList.remove("history-organizing");
}

function endHistoryPointerDrag(event, allowDrop = true) {
  const job = historyPointerDrag;
  if (!job) return false;
  if (job.active) {
    const target = allowDrop ? historyDropTargetAt(event?.clientX, event?.clientY) : null;
    const folderId = String(target?.dataset.historyFolderDrop || "");
    if (target) moveHistoryChatToFolder(job.chatId, folderId);
    historySuppressClickUntil = Date.now() + 250;
    event?.preventDefault();
  }
  job.handle?.releasePointerCapture?.(job.pointerId);
  clearHistoryDragState();
  historyPointerDrag = null;
  return true;
}

function handlePointerMove(event) {
  if (historyPointerDrag) return updateHistoryPointerDrag(event);
  if (liquidDragJob) {
    updateLiquidFromPointer(event.clientX, liquidDragJob.control);
    return;
  }
  if (canvasPanJob) {
    state.canvasView.x = canvasPanJob.x + (event.clientX - canvasPanJob.startX);
    state.canvasView.y = canvasPanJob.y + (event.clientY - canvasPanJob.startY);
    applyCanvasView();
    return;
  }
  if (!pointerJob) return;
  if (pointerJob.type === "drag") {
    const left = (event.clientX - pointerJob.boardRect.left) / pointerJob.scale - pointerJob.offsetX;
    const top = (event.clientY - pointerJob.boardRect.top) / pointerJob.scale - pointerJob.offsetY;
    pointerJob.node.style.left = `${left}px`;
    pointerJob.node.style.top = `${top}px`;
    return;
  }

  const minWidth = 230;
  const minHeight = 140;
  const dx = (event.clientX - pointerJob.startX) / pointerJob.scale;
  const dy = (event.clientY - pointerJob.startY) / pointerJob.scale;
  const dir = pointerJob.direction;
  let left = pointerJob.left;
  let top = pointerJob.top;
  let width = pointerJob.width;
  let height = pointerJob.height;

  if (dir.includes("e")) width = pointerJob.width + dx;
  if (dir.includes("s")) height = pointerJob.height + dy;
  if (dir.includes("w")) {
    width = pointerJob.width - dx;
    left = pointerJob.left + dx;
  }
  if (dir.includes("n")) {
    height = pointerJob.height - dy;
    top = pointerJob.top + dy;
  }

  if (width < minWidth) {
    if (dir.includes("w")) left -= minWidth - width;
    width = minWidth;
  }
  if (height < minHeight) {
    if (dir.includes("n")) top -= minHeight - height;
    height = minHeight;
  }

  pointerJob.node.style.left = `${left}px`;
  pointerJob.node.style.top = `${top}px`;
  pointerJob.node.style.width = `${width}px`;
  pointerJob.node.style.height = `${height}px`;
  syncTokenMeterVisibility(pointerJob.node);
  syncAnswerFooterScales(pointerJob.node);
}

function endPointerJob(event) {
  if (historyPointerDrag) return endHistoryPointerDrag(event, event?.type === "pointerup");
  document.body.classList.remove("interaction-dragging");
  if (liquidDragJob) {
    liquidDragJob.control.classList.remove("dragging");
    liquidDragJob = null;
  }
  if (canvasPanJob) {
    canvasPanJob.viewport.classList.remove("canvas-panning");
    canvasPanJob = null;
    save();
  }
  if (!pointerJob) return;
  pointerJob.node.classList.remove("window-dragging");
  syncTokenMeterVisibility(pointerJob.node);
  syncAnswerFooterScales(pointerJob.node);
  writeLayoutFromNode(pointerJob.node);
  save();
  pointerJob = null;
}

function beginPointerIsolation() {
  window.getSelection?.()?.removeAllRanges();
  document.body.classList.add("interaction-dragging");
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

$("#app").addEventListener("click", event => {
  if (Date.now() < historySuppressClickUntil) {
    event.preventDefault();
    return;
  }
  if (!event.target.closest("[data-token-usage]")) hideTokenUsagePopover();
  if (!event.target.closest(".model-context-menu")) closeModelContextMenu();
  if (!event.target.closest(".history-context-menu")) closeHistoryContextMenu();
  const managedTopControl = event.target.closest("[data-act='toggle-answer-model-picker'], [data-act='toggle-zoom-control']");
  if (state.answerModelPickerOpen && !managedTopControl && !event.target.closest("[data-answer-model-control], [data-answer-model-layer]")) {
    closeAnswerModelPicker();
  }
  if (state.zoomControlOpen && !managedTopControl && !event.target.closest("[data-zoom-control]")) {
    closeZoomPopover();
  }
  if (event.target.matches?.("[data-answer-model-layer]")) {
    return closeAnswerModelPicker();
  }
  if (state.mentionOpen && !event.target.closest("[data-mention-menu]") && !event.target.closest("[data-act='toggle-mention-menu']")) {
    closeMentionMenu();
  }
  const markdownLink = event.target.closest(".md a[href]");
  if (markdownLink) {
    event.preventDefault();
    return openUrl(markdownLink.href);
  }

  if (event.target.classList?.contains("model-picker-layer")) {
    return closeModelPicker();
  }

  if (event.target.classList?.contains("hidden-layer")) {
    return closeHiddenWindowsPanel();
  }

  if (event.target.classList?.contains("clear-confirm-layer")) {
    return cancelClearConfirmation();
  }

  if (event.target.classList?.contains("hidden-confirm-layer")) {
    return cancelClearHiddenWindows();
  }

  if (event.target.classList?.contains("provider-confirm-layer")) {
    return cancelDeleteProvider();
  }

  if (event.target.classList?.contains("key-layer")) {
    return closeKeyModal();
  }

  if (event.target.classList?.contains("modal-layer")) {
    return closePanel();
  }

  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.act;

  if (action === "min") return window.askManyWindow.minimize();
  if (action === "max") return window.askManyWindow.maximize();
  if (action === "close") return window.askManyWindow.close();
  if (action === "toggle-answer-model-picker") {
    if (state.answerModelPickerOpen) return closeAnswerModelPicker();
    if (state.zoomControlOpen) {
      return closeZoomPopover(() => { state.answerModelPickerOpen = true; });
    }
    state.answerModelPickerOpen = true;
    return refreshTopPopoverControls();
  }
  if (action === "close-answer-model-picker") {
    return closeAnswerModelPicker();
  }
  if (action === "select-answer-model") {
    const modelId = button.dataset.id || "";
    return closeAnswerModelPicker(() => {
      state.answerModelId = modelId;
      save();
    });
  }
  if (action === "toggle-zoom-control") {
    if (state.zoomControlOpen) return closeZoomPopover();
    if (state.answerModelPickerOpen) {
      return closeAnswerModelPicker(() => { state.zoomControlOpen = true; });
    }
    state.zoomControlOpen = true;
    return refreshTopPopoverControls();
  }
  if (action === "toggle-card-headers") {
    state.cardHeadersHidden = !state.cardHeadersHidden;
    applyAppearance();
    syncCardHeaderToggle();
    save();
    return toast(state.cardHeadersHidden ? "对话框顶栏已隐藏" : "对话框顶栏已显示");
  }
  if (action === "toggle-card-actions") {
    state.cardActionsHidden = !state.cardActionsHidden;
    applyAppearance();
    syncCardActionsToggle();
    save();
    return toast(state.cardActionsHidden ? "对话框操作栏已隐藏" : "对话框操作栏已显示");
  }
  if (action === "toggle-card-thinking-panels") {
    state.cardThinkingHidden = !state.cardThinkingHidden;
    applyAppearance();
    syncCardThinkingToggle();
    save();
    return toast(state.cardThinkingHidden ? "思考过程已隐藏" : "思考过程已显示");
  }
  if (action === "setup-next") {
    state.setupStep = 1;
    save();
    return render();
  }
  if (action === "setup-back") {
    state.setupStep = 0;
    save();
    return render();
  }
  if (action === "setup-skip" || action === "setup-done") {
    state.setupDone = true;
    save();
    return render();
  }
  if (action === "new-chat") {
    state.activeChatId = null;
    stageTitleRenameChatId = "";
    state.draft = "";
    state.mentionOpen = false;
    state.continueComposerModelId = "";
    state.hiddenPanelOpen = false;
    state.centerComposerOpen = false;
    save();
    return render();
  }
  if (action === "open-chat") {
    return openHistoryChat(button.dataset.id);
  }
  if (action === "rename-current-chat") return startStageTitleRename();
  if (action === "delete-chat") {
    return deleteHistoryChatById(button.dataset.id);
  }
  if (action === "delete-history-context") return deleteHistoryContextTarget(button.dataset.type, button.dataset.id);
  if (action === "create-history-folder") return createHistoryFolder();
  if (action === "select-history-folder") return selectHistoryFolder(button.dataset.id);
  if (action === "toggle-history-folder") return toggleHistoryFolder(button.dataset.id);
  if (action === "rename-history-folder") return startHistoryRename("folder", button.dataset.id);
  if (action === "rename-history-chat") return startHistoryRename("chat", button.dataset.id);
  if (action === "clear-history") {
    return requestClearConfirmation("history");
  }
  if (action === "toggle-history") {
    return toggleHistoryCollapsed();
  }
  if (action === "toggle-catalog") {
    const id = button.dataset.id;
    state.catalogCollapsed[id] = !state.catalogCollapsed[id];
    save();
    return render();
  }
  if (action === "open-panel") {
    return setPanel(button.dataset.panel);
  }
  if (action === "close-panel") {
    return closePanel();
  }
  if (action === "open-key-modal") {
    state.keyModalProvider = button.dataset.provider || selectedProviderKey();
    save();
    return refreshKeyModal();
  }
  if (action === "close-key-modal") {
    return closeKeyModal();
  }
  if (action === "add-provider-key") {
    const provider = button.dataset.provider;
    const keys = editableProviderKeys(provider);
    keys.push("");
    setProviderKeys(provider, keys);
    save();
    refreshKeyModal();
    refreshProviderDetail();
    return requestAnimationFrame(() => {
      const inputs = $$(`[data-key-value][data-provider="${provider}"]`);
      inputs.at(-1)?.focus();
    });
  }
  if (action === "hide-provider-key") {
    const provider = button.dataset.provider;
    const index = Number(button.dataset.index || 0);
    const keys = editableProviderKeys(provider).filter((_, itemIndex) => itemIndex !== index);
    setProviderKeys(provider, keys);
    save();
    refreshKeyModal();
    return refreshProviderDetail();
  }
  if (action === "toggle-model-menu") {
    state.openModelMenuId = state.openModelMenuId === button.dataset.id ? "" : button.dataset.id;
    save();
    return render();
  }
  if (action === "hide-model") {
    if (state.answerModelId === button.dataset.id) state.answerModelId = "";
    state.models = state.models.filter(model => model.id !== button.dataset.id);
    state.openModelMenuId = "";
    save();
    return render();
  }
  if (action === "select-provider") {
    return selectProvider(button.dataset.provider);
  }
  if (action === "request-delete-provider") return requestDeleteProvider(button.dataset.provider);
  if (action === "cancel-delete-provider") return cancelDeleteProvider();
  if (action === "confirm-delete-provider") return confirmDeleteProvider(button.dataset.provider);
  if (action === "restore-deleted-providers") return restoreDeletedProviders();
  if (action === "clear-provider-search") {
    return clearProviderSearch();
  }
  if (action === "toggle-model-family") {
    const key = `${button.dataset.provider}::${button.dataset.family}`;
    state.modelFamilyCollapsed[key] = !state.modelFamilyCollapsed[key];
    save();
    const section = button.closest(".model-family");
    section?.classList.toggle("collapsed", state.modelFamilyCollapsed[key]);
    const icon = $("span", button);
    if (icon) icon.textContent = state.modelFamilyCollapsed[key] ? "›" : "⌄";
    return;
  }
  if (action === "toggle-provider-model") return toggleProviderModel(button.dataset.provider, button.dataset.model);
  if (action === "delete-provider-model") return deleteProviderModel(button.dataset.provider, button.dataset.model);
  if (action === "toggle-picker-model") return togglePickerModel(button.dataset.provider, button.dataset.model);
  if (action === "toggle-model-thinking") return toggleModelThinking(button.dataset.provider, button.dataset.model);
  if (action === "toggle-answer-model-thinking") return toggleAnswerModelThinking();
  if (action === "toggle-card-thinking") return toggleCardThinking(button.dataset.id);
  if (action === "toggle-card-web-search") return toggleCardWebSearch(button.dataset.id);
  if (action === "toggle-web-search") return toggleWebSearch();
  if (action === "health-test-provider-models") return testProviderModelsHealth(button.dataset.provider);
  if (action === "health-test-fetched-models") return testFetchedModelsHealth(button.dataset.provider);
  if (action === "add-manual-model") return addManualModel(button.dataset.provider);
  if (action === "reset-provider-base") return resetProviderBase(button.dataset.provider);
  if (action === "open-url") return openUrl(button.dataset.url);
  if (action === "toggle-favorite") return toggleFavorite(button);
  if (action === "use-catalog") return useCatalog(button);
  if (action === "add-custom-model") return addCustomModel();
  if (action === "fetch-models") return fetchServerModels(button.dataset.provider);
  if (action === "close-model-picker") return closeModelPicker();
  if (action === "toggle-mention-menu") {
    if (state.mentionOpen) return closeMentionMenu();
    setMentionMenu(true);
    if (state.mentionOpen) $("#draft")?.focus();
    return;
  }
  if (action === "insert-mention") return insertMention(button);
  if (action === "pick-file") return pickFiles();
  if (action === "send") return sendPrompt();
  if (action === "open-center-composer") {
    state.centerComposerOpen = true;
    save();
    refreshWorkspace();
    return requestAnimationFrame(() => $("#draft")?.focus());
  }
  if (action === "continue-model") return openModelContinue(button.dataset.id);
  if (action === "send-model-continue") return continueConversation(button.dataset.id, state.continueDrafts[button.dataset.id] || "");
  if (action === "cancel-model-continue") return closeModelContinue(button.dataset.id, true);
  if (action === "continue-all") return continueConversation();
  if (action === "stop-model") return stopModel(button.dataset.id);
  if (action === "hide-workspace-window") return hideWorkspaceWindow(button.dataset.id);
  if (action === "restore-workspace-window") return restoreWorkspaceWindow(button.dataset.id);
  if (action === "copy-hidden-window") return copyHiddenWindow(button.dataset.id);
  if (action === "delete-hidden-window") return deleteHiddenWindows([button.dataset.id]);
  if (action === "request-clear-hidden") return requestClearHiddenWindows();
  if (action === "cancel-clear-hidden") return cancelClearHiddenWindows();
  if (action === "confirm-clear-hidden") return confirmClearHiddenWindows();
  if (action === "cancel-clear-confirm") return cancelClearConfirmation();
  if (action === "confirm-clear-request") return confirmClearRequest();
  if (action === "open-hidden-windows") {
    state.hiddenPanelOpen = true;
    state.hiddenClearConfirmOpen = false;
    save();
    return refreshHiddenPanel();
  }
  if (action === "close-hidden-windows") {
    return closeHiddenWindowsPanel();
  }
  if (action === "clear-current-chat") return requestClearConfirmation("current-chat");
  if (action === "stop-all") return stopAll();
  if (action === "copy-answer") return copyAnswer(button.dataset.id);
  if (action === "arrange") return arrangeWorkspace();
  if (action === "reset-canvas-view") return resetCanvasView();
  if (action === "reset-settings") return resetSettings();
  if (action === "set-liquid-setting") return applyLiquidSetting(button.dataset.key, button.dataset.value);
  if (action === "set-theme-color") {
    state.settings.themeColor = normalizeHexColor(button.dataset.value);
    state.settings.themeColorSource = "preset";
    state.settings.folderIconTheme = folderIconThemeByColor[state.settings.themeColor] || state.settings.folderIconTheme;
    save();
    applyAppearance();
    return syncThemeColorControls();
  }
  if (action === "set-theme") {
    state.settings.theme = button.dataset.value;
    save();
    applyAppearance();
    return updateChoiceButtons("set-theme", button.dataset.value);
  }
  if (action === "set-window-controls") {
    return applyLiquidSetting("windowControls", button.dataset.value);
  }
  if (action === "set-font-size") {
    state.settings.fontSize = button.dataset.value;
    save();
    applyAppearance();
    return updateChoiceButtons("set-font-size", button.dataset.value);
  }
  if (action === "set-motion") {
    state.settings.motion = button.dataset.value;
    save();
    applyAppearance();
    return updateChoiceButtons("set-motion", button.dataset.value);
  }
});

$("#app").addEventListener("contextmenu", event => {
  const historyChat = event.target.closest("[data-history-chat-id]");
  if (historyChat) return openHistoryContextMenu(event, "chat", historyChat.dataset.historyChatId);
  const historyFolder = event.target.closest("[data-history-folder-id]");
  if (historyFolder) return openHistoryContextMenu(event, "folder", historyFolder.dataset.historyFolderId);
  const row = event.target.closest("[data-model-row]");
  if (row) return openModelContextMenu(event, row);
  closeModelContextMenu();
  closeHistoryContextMenu();
});

$("#app").addEventListener("dblclick", async event => {
  const historyTarget = event.target.closest("[data-history-rename-target]");
  if (historyTarget) {
    event.preventDefault();
    return startHistoryRename(historyTarget.dataset.historyRenameTarget, historyTarget.dataset.id);
  }
  const modelName = event.target.closest("[data-copy-model-name]")?.dataset.copyModelName || "";
  if (!modelName) return;
  event.preventDefault();
  window.getSelection?.()?.removeAllRanges();
  await navigator.clipboard.writeText(modelName);
  toast("模型号已复制");
});

$("#app").addEventListener("keydown", event => {
  const stageInput = event.target.closest(".stage-title-input");
  if (stageInput) {
    if (event.key === "Enter") {
      event.preventDefault();
      finishStageTitleRename(stageInput, true);
    } else if (event.key === "Escape") {
      event.preventDefault();
      finishStageTitleRename(stageInput, false);
    }
    return;
  }
  const input = event.target.closest(".history-rename-input");
  if (!input) return;
  if (event.key === "Enter") {
    event.preventDefault();
    finishHistoryRename(input, true);
  } else if (event.key === "Escape") {
    event.preventDefault();
    finishHistoryRename(input, false);
  }
});

$("#app").addEventListener("focusout", event => {
  const stageInput = event.target.closest(".stage-title-input");
  if (stageInput && stageTitleRenameChatId) return finishStageTitleRename(stageInput, true);
  const input = event.target.closest(".history-rename-input");
  if (input && historyRenameTarget) finishHistoryRename(input, true);
});

document.addEventListener("selectstart", event => {
  if (pointerJob || canvasPanJob || liquidDragJob || historyPointerDrag?.active) event.preventDefault();
});

document.addEventListener("dragstart", event => {
  if (event.target.closest?.(".shell")) event.preventDefault();
});

document.addEventListener("pointerdown", event => {
  if (event.button !== 0) return;
  const historyHandle = event.target.closest?.("[data-history-drag-chat]");
  if (historyHandle) {
    historyPointerDrag = {
      chatId: String(historyHandle.dataset.historyDragChat || ""),
      element: historyHandle.closest(".history-item"),
      handle: historyHandle,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      active: false
    };
    historyHandle.setPointerCapture?.(event.pointerId);
    return;
  }
  const workspaceNode = event.target.closest?.(".node[data-drag-id]");
  if (workspaceNode) bringWorkspaceWindowToFront(workspaceNode.dataset.dragId, workspaceNode);
  const liquid = event.target.closest("[data-liquid-setting]");
  if (liquid) return beginLiquidDrag(event, liquid);

  const resizeHandle = event.target.closest("[data-resize]");
  if (resizeHandle) return beginResize(event, resizeHandle);

  const dragHandle = event.target.closest("[data-drag-handle]");
  if (dragHandle && !event.target.closest("button, input, textarea, select, a, label, summary, [data-token-usage], [contenteditable='true']")) {
    return beginDrag(event, dragHandle);
  }

  const viewport = event.target.closest("[data-canvas-viewport]");
  if (viewport && !event.target.closest(".node")) return beginCanvasPan(event, $("#orbit"));
});

document.addEventListener("pointermove", handlePointerMove);
document.addEventListener("pointerup", endPointerJob);
document.addEventListener("pointercancel", endPointerJob);

document.addEventListener("wheel", event => {
  if (!event.ctrlKey || !event.target.closest("[data-canvas-viewport]")) return;
  event.preventDefault();
  zoomCanvasAt(event.clientX, event.clientY, event.deltaY);
}, { passive: false });

$("#fileInput").addEventListener("change", async event => {
  await handleFiles(event.target.files);
  event.target.value = "";
});

document.addEventListener("dragenter", event => {
  if (![...event.dataTransfer?.types || []].includes("Files")) return;
  dragDepth += 1;
  document.body.classList.add("dragging-file");
});

document.addEventListener("dragover", event => {
  if (![...event.dataTransfer?.types || []].includes("Files")) return;
  event.preventDefault();
});

document.addEventListener("dragleave", event => {
  dragDepth = Math.max(0, dragDepth - 1);
  if (!dragDepth) document.body.classList.remove("dragging-file");
});

document.addEventListener("drop", async event => {
  if (!event.dataTransfer?.files?.length) return;
  event.preventDefault();
  dragDepth = 0;
  document.body.classList.remove("dragging-file");
  await handleFiles(event.dataTransfer.files);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && ($(".history-context-menu") || $(".model-context-menu"))) {
    closeHistoryContextMenu();
    closeModelContextMenu();
    return;
  }
  if (event.ctrlKey && event.key.toLowerCase() === "n") {
    event.preventDefault();
    state.activeChatId = null;
    stageTitleRenameChatId = "";
    state.draft = "";
    save();
    render();
  }
});

window.matchMedia?.("(prefers-color-scheme: dark)").addEventListener?.("change", () => {
  if (state.settings.theme === "system") applyAppearance();
});

window.addEventListener("resize", () => scheduleTokenMeterVisibility());

try {
  unsubscribe = window.askManyApi.onChunk(handleChunk);
  window.addEventListener("beforeunload", () => {
    unsubscribe?.();
    unsubscribeWindowState?.();
    flushSave();
  });
  render();
  Promise.resolve(window.askManyWindow.isMaximized?.())
    .then(syncWindowMaximizedControl)
    .catch(() => {});
  unsubscribeWindowState = window.askManyWindow.onMaximizedChange?.(syncWindowMaximizedControl) || null;
} catch (error) {
  showFatal(error);
}
