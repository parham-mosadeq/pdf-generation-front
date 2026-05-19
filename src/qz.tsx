import HTML from "./a.html?raw";
import { connectQZ } from "./qz-tray/connect";

import qz from "qz-tray";

async function printHTML(html: string[]) {
  console.log(qz.printers, "printer ");
  const printer = await qz.printers.getDefault();

  const config = qz.configs.create(printer, {
    rasterize: true,
  });

  const data = [
    {
      type: "html",
      format: "plain",
      data: html,
    },
  ];

  await qz.print(config, data);
}

export default function Qz() {
  const docs = Array.from({ length: 1000 }, () => HTML);
  const handlePrint = async () => {
    try {
      await connectQZ();

      await printHTML(docs);

      console.log("Printed successfully");
    } catch (err) {
      console.error("Print failed:", err);
    }
  };

  return (
    <div>
      <button onClick={handlePrint}>Start Batch Print</button>
    </div>
  );
}
