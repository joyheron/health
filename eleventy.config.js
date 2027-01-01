export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/*.css");
  eleventyConfig.addPassthroughCopy("src/fonts");

  eleventyConfig.addCollection("topics", (collectionApi) =>
    collectionApi
      .getAll()
      .filter((item) => item.data.layout === "post.njk")
      .sort((a, b) => a.data.title.localeCompare(b.data.title))
  );

  return {
    pathPrefix: "/health/",
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
    },
  };
}
