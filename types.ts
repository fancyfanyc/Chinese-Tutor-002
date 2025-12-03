export interface ExampleSentence {
  sentence: string;
  pinyin: string;
  meaning: string;
}

export interface CharacterData {
  character: string;
  pinyin: string;
  definition: string;
  radical: string;
  strokeCount: number;
  etymology: string;
  examples: ExampleSentence[];
}

export interface HanziWriterOptions {
  width: number;
  height: number;
  padding: number;
  showOutline: boolean;
  strokeAnimationSpeed: number;
  delayBetweenStrokes: number;
  strokeColor: string;
  radicalColor: string | null;
  outlineColor: string;
  drawingWidth: number;
  showCharacter: boolean;
  showHintAfterMisses: number;
  highlightOnVariation: boolean;
}

// Declaration for the external HanziWriter library if not typed
export declare class HanziWriter {
  static create(element: HTMLElement | string, character: string, options?: Partial<HanziWriterOptions>): HanziWriter;
  animateCharacter(options?: { onComplete?: () => void }): void;
  loopCharacterAnimation(): void;
  quiz(options?: { onComplete?: (summary: { totalMistakes: number }) => void }): void;
  showCharacter(options?: { onComplete?: () => void }): void;
  hideCharacter(options?: { onComplete?: () => void }): void;
  cancelQuiz(): void;
  setCharacter(character: string): void;
}
