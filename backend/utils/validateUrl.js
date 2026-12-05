const urlPattern = /^https?:\/\/(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?::\d{1,5})?(?:[/?#][a-z0-9._~:/?%#[\]@!$&'()*+,;=-]*)?$/i;

module.exports = (value) => {
  if (!urlPattern.test(value)) return false;
  return URL.canParse(value);
};
