const vlSchema = "https://vega.github.io/schema/vega-lite/v5.json";
const dataUrl = "embeddings_2d.csv";
const mapLinkedSpecUrl = "linked_map_bar.json";

// 1) Top Vizs: Map + community bar (keeps your original Altair linkage)
vegaEmbed("#map-linked-view", mapLinkedSpecUrl, { actions: false })
  .catch(console.error);

// 2) The Bottom Viz: Bar chart (left) + PCA scatter (right) with two-way linking
const bottomSpec = {
  $schema: vlSchema,
  data: { url: dataUrl },

  hconcat: [
    // The Bottom Left Viz: Average ENERGY STAR Score by Property Type
    {
      params: [
        {
          name: "typeSelect",
          select: { type: "point", fields: ["Primary_Property_Type"] }
        }
      ],
      transform: [
        { filter: { param: "brush" } },
        {
          aggregate: [
            { op: "mean", field: "ENERGY_STAR_Score", as: "Avg_Score" },
            { op: "count", as: "Building_Count" }
          ],
          groupby: ["Primary_Property_Type"]
        }
      ],
      mark: "bar",
      width: 450,
      height: 350,
      encoding: {
        y: {
          field: "Primary_Property_Type",
          type: "nominal",
          title: "Primary Property Type",
          sort: "-x"
        },
        x: {
          field: "Avg_Score",
          type: "quantitative",
          title: "Average ENERGY STAR Score"
        },
        color: {
          condition: {
            param: "typeSelect",
            field: "Avg_Score",
            type: "quantitative",
            scale: { scheme: "magma" }
          },
          value: "#dddddd"
        },
        tooltip: [
          { field: "Primary_Property_Type", type: "nominal", title: "Property Type" },
          { field: "Avg_Score", type: "quantitative", title: "Avg ENERGY STAR Score" },
          { field: "Building_Count", type: "quantitative", title: "# Buildings" }
        ]
      },
      title: "Average ENERGY STAR Score by Property Type (Filtered by PCA Brush)"
    },

    // Teh Right Viz: PCA scatterplot
    {
      params: [{ name: "brush", select: { type: "interval" } }],
      transform: [{ filter: { param: "typeSelect" } }],
      mark: { type: "circle", opacity: 0.7 },
      width: 450,
      height: 350,
      encoding: {
        x: { field: "x", type: "quantitative", title: "PCA 1" },
        y: { field: "y", type: "quantitative", title: "PCA 2" },
        color: {
          field: "ENERGY_STAR_Score",
          type: "quantitative",
          title: "ENERGY STAR Score",
          scale: { scheme: "turbo" }
        },
        tooltip: [
          { field: "ENERGY_STAR_Score", type: "quantitative", title: "Energy Star" },
          { field: "Year_Built", type: "quantitative", title: "Year Built" },
          { field: "Primary_Property_Type", type: "nominal", title: "Property Type" },
          { field: "Community_Area", type: "nominal", title: "Community Area" }
        ]
      },
      title: "PCA Embedding Colored by ENERGY STAR Score"
    }
  ],
  spacing: 350
};

// Embed combined bottom view
vegaEmbed("#bottom-views", bottomSpec, { actions: false })
  .catch(console.error);
