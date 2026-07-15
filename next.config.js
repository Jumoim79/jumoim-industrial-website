const withNextIntl = require("next-intl/plugin")(
  "./src/i18n/request.ts"
);


const nextConfig = {

};

module.exports = withNextIntl(nextConfig);