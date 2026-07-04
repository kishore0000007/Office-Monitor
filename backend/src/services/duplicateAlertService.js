const alerts = new Set();

function alreadySent(key) {
  return alerts.has(key);
}

function remember(key) {
  alerts.add(key);
}

module.exports = {
  alreadySent,
  remember,
};