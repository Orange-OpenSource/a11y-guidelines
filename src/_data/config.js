const S = require("string");
const anchor = require("markdown-it-anchor");
const locales = require("./locales");
const helpers = require("./helpers");

const DEFAULT_LOCALE = "fr";

const getLocale = (state) => {
  const env = state.env || {};
  if (env.locale && locales[env.locale]) return env.locale;
  const url = (env.page && env.page.url) || "";
  return url.startsWith("/en/") ? "en" : DEFAULT_LOCALE;
};

const getPermalink = (locale, title) => {
  const prefix = helpers.translate("headingsAnchor.directLink", locale);
  return anchor.permalink.linkInsideHeader({
    symbol: "#",
    placement: "after",
    space: true,
    class: "header-anchor",
    renderAttrs: () => ({ "aria-label": `${prefix} ${title}` }),
  });
};

module.exports = {
  environment: process.env.ELEVENTY_ENV,
  eleventy: {
    markdownIt: {
      html: true,
      breaks: true,
      linkify: true,
    },
    markdownItCustomParser: function (md) {
      const defaultRender = md.renderer.rules.image;

      md.renderer.rules.image = function (tokens, idx, options, env, self) {
        tokens[idx].attrPush(["class", "img-fluid"]);
        return defaultRender(tokens, idx, options, env, self);
      };
    },
    markdownItAnchor: {
      level: 2,
      slugify: (str) => S(str).slugify().toString(),
      permalink: (slug, opts, state, idx) => {
        const inline = state.tokens[idx + 1];
        const title = (inline.children || [])
          .filter((t) => t.type === "text" || t.type === "code_inline")
          .map((t) => t.content)
          .join("");
        return getPermalink(getLocale(state), title)(slug, opts, state, idx);
      },
    },
  },
  toc: {
    selector: ["h2", "h3", "h4", "h5", "h6"],
  },
};
