export const CONVERTER_API =
  process.env.CONVERTER_API ?? "http://192.168.1.117:3002";

export function getConverterEndpoint(path = "/convert_media") {
  return `${CONVERTER_API.replace(/\/$/, "")}${path}`;
}
