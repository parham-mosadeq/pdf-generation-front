// printConfig.ts
import qz from "qz-tray";

export function createConfig(printer: string) {
  return qz.configs.create(printer, {
    copies: 1,
    rasterize: true, // IMPORTANT for HTML
    margins: { top: 0, bottom: 0, left: 0, right: 0 },
  });
}
// print.ts

export async function printHTML(printer: string, html: string) {
  const config = createConfig(printer);

  const data = [
    {
      type: "html",
      format: "plain",
      data: html,
    },
  ];

  await qz.print(config, data);
}
