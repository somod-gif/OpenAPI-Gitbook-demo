(function () {
  // Option 1: Embedded spec (small demo)
  const spec = {
    openapi: "3.0.3",
    info: {
      title: "Demo API",
      version: "1.0.0",
      description: "Tiny example API with one endpoint: GET /hello"
    },
    paths: {
      "/hello": {
        get: {
          summary: "Say hello",
          responses: {
            "200": {
              description: "A successful response",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      message: { type: "string", example: "Hello, world!" }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  };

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
})();
