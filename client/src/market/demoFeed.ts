// FILE: Desktop/ShadowGrid/client/src/market/demoFeed.ts

export class DemoFeed {
  private currentPrice: number;
  private readonly stepSize: number;
  private readonly intervalMs: number;
  private timer: ReturnType<typeof setInterval> | null = null;

  constructor(startPrice: number, stepSize: number, intervalMs: number) {
    this.currentPrice = Math.max(1, startPrice);
    this.stepSize = Math.max(1, stepSize);
    this.intervalMs = Math.max(16, intervalMs);
  }

  start(onTick: (price: number) => void): void {
    this.stop();
    onTick(this.currentPrice);

    this.timer = setInterval(() => {
      const direction = Math.random() < 0.5 ? -1 : 1;
      this.currentPrice = Math.max(1, this.currentPrice + direction * this.stepSize);
      onTick(this.currentPrice);
    }, this.intervalMs);
  }

  stop(): void {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  getCurrentPrice(): number {
    return this.currentPrice;
  }
}