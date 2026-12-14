const TOKEN_KEY = "lionlink_token";
const PENDING_ACTION_KEY = "lionlink_pending_action";

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function isAuthenticated() {
  return Boolean(getToken());
}

export function setReturnAction(actionName) {
  sessionStorage.setItem(PENDING_ACTION_KEY, actionName);
}

export function consumeReturnAction() {
  const action = sessionStorage.getItem(PENDING_ACTION_KEY);
  sessionStorage.removeItem(PENDING_ACTION_KEY);
  return action;
}

export function requireAuth(onAuthenticated, onBlocked) {
  if (isAuthenticated()) {
    if (typeof onAuthenticated === "function") onAuthenticated();
    return true;
  }
  if (typeof onBlocked === "function") onBlocked();
  return false;
}