(function () {
  const specUrl = "https://somod-gif.github.io/OpenAPI-Gitbook-demo/openapi.yaml";

  window.ui = SwaggerUIBundle({
    url: specUrl,
    dom_id: "#swagger-ui",
    deepLinking: true,
    presets: [
      SwaggerUIBundle.presets.apis,
      SwaggerUIBundle.SwaggerUIStandalonePreset
    ],
    layout: "BaseLayout"
  });
})();


  // Option 2: Load from remote URL
  // const specUrl = "https://raw.githubusercontent.com/<your-username>/<your-repo>/main/openapi.yaml";

  window.ui = SwaggerUIBundle({
    spec, // or use: url: specUrl
    dom_id: "#swagger-ui",
    deepLinking: true,
    presets: [
      SwaggerUIBundle.presets.apis,
      SwaggerUIBundle.SwaggerUIStandalonePreset
    ],
    layout: "BaseLayout"
  });

