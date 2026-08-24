declare global {
  namespace GeoJSON {
    type FeatureCollection<
      G extends import("geojson").Geometry | null = import("geojson").Geometry,
      P = GeoJsonProperties,
    > = import("geojson").FeatureCollection<G, P>;
    type Feature<
      G extends import("geojson").Geometry | null = import("geojson").Geometry,
      P = GeoJsonProperties,
    > = import("geojson").Feature<G, P>;
    type GeoJsonProperties = import("geojson").GeoJsonProperties;
    type LineString = import("geojson").LineString;
    type Point = import("geojson").Point;
  }
}

export {};
