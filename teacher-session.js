(() => {
  const SESSION_KEY = 'aipoet_teacher_session_v1';

  const MESSAGES = {
    CONFIG_ERROR: '教师体验服务尚未配置，请联系作者。',
    INVALID_INVITE: '邀请链接无效，请使用作者提供的完整链接。',
    INVITE_EXPIRED: '邀请链接已过期。请使用新的链接，或返回站点使用本地示例。',
    QUOTA_EXHAUSTED: '本次课程体验的额度已用完。可返回站点使用本地示例。',
    RATE_LIMITED: '请求太频繁，请稍等几秒后重试。',
    PAYLOAD_TOO_LARGE: '输入内容过长，请缩短后重试。',
    INVALID_INPUT: '请求内容不符合要求，请返回重试。',
    UNSUPPORTED_TASK: '请求内容不符合要求，请返回重试。',
    INVALID_REQUEST: '请求内容不符合要求，请返回重试。',
    INVALID_CONTENT_TYPE: '请求格式不正确，请返回重试。',
    ORIGIN_NOT_ALLOWED: '当前页面来源不被允许，请从 AI Poet 站点进入。',
    MODEL_TIMEOUT: '模型响应超时，本次可能已计入额度，请稍后重试。',
    MODEL_UPSTREAM_ERROR: '模型服务暂时不可用，请稍后重试。',
    MODEL_INVALID_RESPONSE: '模型返回格式异常，请稍后重试。',
    QUOTA_STORE_UNAVAILABLE: '体验额度服务暂时不可用，真实生成已停用。',
    NETWORK_ERROR: '无法连接教师体验服务，请检查网络后重试。',
    NO_SESSION: '课程体验凭证不存在，请重新打开作者提供的链接。',
    default: '请求失败，请稍后重试。',
  };

  class TeacherError extends Error {
    constructor(code, message, status = 0) {
      super(message || MESSAGES[code] || MESSAGES.default);
      this.name = 'TeacherError';
      this.code = code;
      this.status = status;
    }
  }

  function readToken() {
    try {
      return sessionStorage.getItem(SESSION_KEY) || '';
    } catch (_) {
      return '';
    }
  }

  function isCourseMode() {
    if (window.AI_POET_COURSE_MODE !== true) return false;
    try {
      getApiBase();
      return true;
    } catch (_) {
      return false;
    }
  }

  function hasSession() {
    if (isCourseMode()) return true;
    const token = readToken();
    return token.length >= 16 && token.length <= 512;
  }

  function setToken(token) {
    if (typeof token !== 'string' || token.length < 16 || token.length > 512) {
      throw new TeacherError('INVALID_INVITE', MESSAGES.INVALID_INVITE);
    }
    try {
      sessionStorage.setItem(SESSION_KEY, token);
    } catch (_) {
      throw new TeacherError('CONFIG_ERROR', '当前浏览器无法保存课程体验凭证，请检查隐私设置。');
    }
  }

  function clearSession() {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch (_) {
      // Ignore storage failures; the memory fallback is intentionally absent.
    }
  }

  function getApiBase() {
    const raw = String(window.AI_POET_TEACHER_API || '').trim();
    if (!raw || raw.includes('REPLACE_WITH_FC_HTTPS_BASE')) {
      throw new TeacherError('CONFIG_ERROR', MESSAGES.CONFIG_ERROR);
    }
    let url;
    try {
      url = new URL(raw);
    } catch (_) {
      throw new TeacherError('CONFIG_ERROR', MESSAGES.CONFIG_ERROR);
    }
    if (url.username || url.password || url.search || url.hash) {
      throw new TeacherError('CONFIG_ERROR', MESSAGES.CONFIG_ERROR);
    }
    const local = url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname);
    if (url.protocol !== 'https:' && !local) {
      throw new TeacherError('CONFIG_ERROR', MESSAGES.CONFIG_ERROR);
    }
    return `${url.origin}${url.pathname.replace(/\/+$/, '')}`;
  }

  function messageFor(code) {
    return MESSAGES[code] || MESSAGES.default;
  }

  async function parseResponse(response) {
    let data = null;
    try {
      data = await response.json();
    } catch (_) {
      // The status and fallback code below remain usable.
    }
    if (response.ok) {
      if (!data || typeof data !== 'object') {
        throw new TeacherError('MODEL_INVALID_RESPONSE', MESSAGES.MODEL_INVALID_RESPONSE, response.status);
      }
      return data;
    }
    const code = data && data.error && typeof data.error.code === 'string'
      ? data.error.code
      : (response.status === 401 ? 'INVALID_INVITE' : response.status === 403 ? 'INVITE_EXPIRED' : 'default');
    throw new TeacherError(code, messageFor(code), response.status);
  }

  async function request(path, { token, body, signal } = {}) {
    const base = getApiBase();
    const headers = {};
    if (token) headers.Authorization = `Bearer ${token}`;
    if (body !== undefined) headers['Content-Type'] = 'application/json';

    let response;
    try {
      response = await fetch(`${base}${path}`, {
        method: 'POST',
        mode: 'cors',
        credentials: 'omit',
        redirect: 'error',
        cache: 'no-store',
        referrerPolicy: 'no-referrer',
        headers,
        body: body === undefined ? undefined : JSON.stringify(body),
        signal,
      });
    } catch (error) {
      if (error && error.name === 'AbortError') throw error;
      throw new TeacherError('NETWORK_ERROR', MESSAGES.NETWORK_ERROR, 0);
    }
    return parseResponse(response);
  }

  async function verifyToken(token, { signal } = {}) {
    if (typeof token !== 'string' || token.length < 16 || token.length > 512) {
      throw new TeacherError('INVALID_INVITE', MESSAGES.INVALID_INVITE);
    }
    return request('/verify', { token, signal });
  }

  async function poet(task, input, { signal } = {}) {
    const courseMode = isCourseMode();
    const token = courseMode ? '' : readToken();
    if (!courseMode && !token) throw new TeacherError('NO_SESSION', MESSAGES.NO_SESSION);
    return request('/poet', { token, body: { task, input }, signal });
  }

  window.AIPoetTeacher = Object.freeze({
    sessionKey: SESSION_KEY,
    getApiBase,
    getToken: readToken,
    isCourseMode,
    hasSession,
    setToken,
    clearSession,
    verifyToken,
    poet,
  });
})();
