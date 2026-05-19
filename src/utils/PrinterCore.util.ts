type PrintState = {
  index: number;
  total: number;
  status: "idle" | "printing" | "waiting";
};

export class PrintController {
  private batches: string[][];
  private index = 0;
  private onUpdate?: (state: PrintState) => void;

  constructor(documents: string[], batchSize: number) {
    this.batches = this.chunk(documents, batchSize);
  }

  setListener(fn: (state: PrintState) => void) {
    this.onUpdate = fn;
  }

  private emit(status: PrintState["status"]) {
    this.onUpdate?.({
      index: this.index,
      total: this.batches.length,
      status,
    });
  }

  async start() {
    for (this.index = 0; this.index < this.batches.length; this.index++) {
      this.emit("printing");

      await this.printBatch(this.batches[this.index]);

      this.emit("waiting");

      const ok = await this.askContinue();

      if (!ok) break;
    }

    this.emit("idle");
  }

  private async printBatch(batch: string[]) {
    const win = this.openWindow(batch);

    await this.waitForUserReturn(win);
  }

  private openWindow(batch: string[]) {
    const win = window.open("", "_blank", "width=900,height=700");

    const html = batch
      .map((d) => `<section class="page">${d}</section>`)
      .join("");

    win!.document.write(`
      <html>
      <head>
        <style>
          .print-page {
            page-break-after: always;
            break-after: page;
          }
        </style>
      </head>
        <body>
          ${html}
          <script>
            setTimeout(() => window.print(), 300);
          </script>
        </body>
      </html>
    `);

    win!.document.close();

    return win!;
  }

  private waitForUserReturn(win: Window) {
    return new Promise<void>((resolve) => {
      const timer = setInterval(() => {
        if (win.closed) {
          clearInterval(timer);
          resolve();
        }
      }, 300);
    });
  }

  private askContinue(): Promise<boolean> {
    return Promise.resolve(window.confirm("Continue to next batch?"));
  }

  private chunk<T>(arr: T[], size: number): T[][] {
    const res: T[][] = [];

    for (let i = 0; i < arr.length; i += size) {
      res.push(arr.slice(i, i + size));
    }

    return res;
  }
}
