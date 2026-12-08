export class RetroAudio {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private play(
    type: OscillatorType,
    freqs: [number, number] | number[],
    dur: number,
    vol: number,
    ramp?: 'exp' | 'lin'
  ) {
    if (!this.enabled || typeof window === 'undefined' || !('AudioContext' in window)) return;
    try {
      this.ctx ??= new window.AudioContext();
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      const t0 = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      if (ramp && freqs.length === 2) {
        osc.frequency.setValueAtTime(freqs[0], t0);
        if (ramp === 'lin') osc.frequency.linearRampToValueAtTime(freqs[1], t0 + dur);
        else osc.frequency.exponentialRampToValueAtTime(freqs[1], t0 + dur);
      } else {
        freqs.forEach((f, i) => osc.frequency.setValueAtTime(f, t0 + i * 0.055));
      }
      gain.gain.setValueAtTime(vol, t0);
      gain.gain.exponentialRampToValueAtTime(0.01, t0 + dur);
      osc.start(t0);
      osc.stop(t0 + dur);
    } catch {}
  }

  jump() {
    this.play('square', [170, 480], 0.11, 0.13, 'exp');
  }
  coin() {
    this.play('sine', [987, 987, 1318], 0.25, 0.18);
  }
  stomp() {
    this.play('triangle', [210, 48], 0.14, 0.28, 'exp');
  }
  bonk() {
    this.play('sawtooth', [420, 68], 0.2, 0.3, 'exp');
  }
  powerUp() {
    this.play('triangle', [330, 392, 523, 659, 784], 0.34, 0.18);
  }
  gameOver() {
    this.play('sawtooth', [280, 75], 0.45, 0.24, 'lin');
  }
}

export const audio = new RetroAudio();
