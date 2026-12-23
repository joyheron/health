export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/*.css");
  eleventyConfig.addPassthroughCopy("src/fonts");

  return {
    pathPrefix: "/health/",
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
    },
  };
}
