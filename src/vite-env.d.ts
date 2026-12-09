/* eslint-disable @typescript-eslint/no-explicit-any */
declare module "*.css";
declare module "*.svg";
declare module "*.png";
declare module "matter-js" {
  const content: any;
  export default content;
  export const Engine: any;
  export const Render: any;
  export const Runner: any;
  export const Bodies: any;
  export const Composite: any;
  export const Mouse: any;
  export const MouseConstraint: any;
  export const Events: any;
  export const Body: any;
  export const Vector: any;
  export const Constraint: any;
  export const Sleeping: any;
}
declare namespace Matter {
  type Body = any;
  type Engine = any;
  type Composite = any;
  type MouseConstraint = any;
  type Constraint = any;
}
declare module "maplibre-gl" {
  const content: any;
  export default content;
  export type Map = any;
  export const Map: any;
  export type Marker = any;
  export const Marker: any;
  export const NavigationControl: any;
  export const setWorkerUrl: any;
  export type StyleSpecification = any;
  export type MapLibreMap = any;
}

interface Window {
  __getVisualEditScript?: () => string;
  __webildEditorInitialized?: boolean;
}
