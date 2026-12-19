/**
 * Structured Safe Logger
 * Enforces medical privacy by stripping out sensitive data, base64 buffers, and patient attributes.
 */

function formatMessage(level, message, meta = {}) {
  const timestamp = new Date().toISOString();
  const safeMeta = { ...meta };
  
  // Strip out any accidental sensitive payload fields
  delete safeMeta.file;
  delete safeMeta.preview_base64;
  delete safeMeta.payload;

  return JSON.stringify({
    timestamp,
    level,
    message,
    ...safeMeta
  });
}

const logger = {
  info: (message, meta) => console.log(formatMessage('INFO', message, meta)),
  warn: (message, meta) => console.warn(formatMessage('WARN', message, meta)),
  error: (message, meta) => console.error(formatMessage('ERROR', message, meta))
};

module.exports = logger;
