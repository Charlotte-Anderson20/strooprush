
import { describe, it, expect, beforeEach, vi } from "vitest";

import {
  calculateResults,
  getRemainingTime,
  readBest,
  updateBest,
  STORAGE_KEY,
} from "./gameLogic";

// SCORE CALCULATIONS

describe("Score calculations", () => {
  it("calculates correct answers and accuracy", () => {
    const result = calculateResults({
      correct: 8,
      incorrect: 2,
      times: [100, 200, 300],
    });

    expect(result.correct).toBe(8);
    expect(result.incorrect).toBe(2);
    expect(result.total).toBe(10);
    expect(result.accuracy).toBe(80);
  });

  it("calculates average response time", () => {
    const result = calculateResults({
      correct: 3,
      incorrect: 1,
      times: [100, 200, 300],
    });

    expect(result.average).toBe(200);
  });

  it("calculates fastest and slowest response times", () => {
    const result = calculateResults({
      correct: 3,
      incorrect: 1,
      times: [100, 200, 300],
    });

    expect(result.fastest).toBe(100);
    expect(result.slowest).toBe(300);
  });

  it("handles empty game results", () => {
    const result = calculateResults({
      correct: 0,
      incorrect: 0,
      times: [],
    });

    expect(result.total).toBe(0);
    expect(result.accuracy).toBe(0);
    expect(result.average).toBe(0);
    expect(result.fastest).toBe(0);
    expect(result.slowest).toBe(0);
  });
});

// TIMER LOGIC

describe("Timer logic", () => {
  it("starts at 60 seconds", () => {
    expect(getRemainingTime(1000, 1000)).toBe(60);
  });

  it("decreases as time passes", () => {
    expect(getRemainingTime(1000, 11000)).toBe(50);
  });

  it("reaches zero after 60 seconds", () => {
    expect(getRemainingTime(1000, 61000)).toBe(0);
  });

  it("never returns negative time", () => {
    expect(getRemainingTime(1000, 100000)).toBe(0);
  });
});

// HIGH SCORE PERSISTENCE

describe("High score persistence", () => {
  let storage;

  beforeEach(() => {
    storage = {
      getItem: vi.fn(() => null),
      setItem: vi.fn(),
    };
  });

  it("saves the first personal best", () => {
    const summary = {
      correct: 15,
      accuracy: 75,
      average: 250,
    };

    const result = updateBest(summary, null, storage);

    expect(result).toEqual(summary);

    expect(storage.setItem).toHaveBeenCalledWith(
      STORAGE_KEY,
      JSON.stringify(summary)
    );
  });

  it("updates when the score improves", () => {
    const previous = {
      correct: 10,
      accuracy: 50,
      average: 300,
    };

    const summary = {
      correct: 15,
      accuracy: 75,
      average: 250,
    };

    const result = updateBest(summary, previous, storage);

    expect(result.correct).toBe(15);
    expect(storage.setItem).toHaveBeenCalledTimes(1);
  });

  it("keeps a higher personal best", () => {
    const previous = {
      correct: 20,
      accuracy: 80,
      average: 200,
    };

    const summary = {
      correct: 15,
      accuracy: 75,
      average: 250,
    };

    const result = updateBest(summary, previous, storage);

    expect(result).toEqual(previous);
    expect(storage.setItem).not.toHaveBeenCalled();
  });

  it("updates when scores tie but average time improves", () => {
    const previous = {
      correct: 15,
      accuracy: 75,
      average: 300,
    };

    const summary = {
      correct: 15,
      accuracy: 75,
      average: 200,
    };

    const result = updateBest(summary, previous, storage);

    expect(result.average).toBe(200);
    expect(storage.setItem).toHaveBeenCalledTimes(1);
  });

  it("reads saved personal best", () => {
    const savedBest = {
      correct: 20,
      accuracy: 80,
      average: 200,
    };

    storage.getItem.mockReturnValue(
      JSON.stringify(savedBest)
    );

    expect(readBest(storage)).toEqual(savedBest);
  });

  it("handles invalid saved data", () => {
    storage.getItem.mockReturnValue("invalid-json");

    expect(readBest(storage)).toBeNull();
  });

  it("handles unavailable storage when saving", () => {
    storage.setItem.mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    const summary = {
      correct: 10,
      accuracy: 100,
      average: 200,
    };

    expect(updateBest(summary, null, storage)).toEqual(summary);
  });
});
