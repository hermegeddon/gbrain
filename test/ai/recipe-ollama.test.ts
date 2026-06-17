import { describe, expect, test } from 'bun:test';
import { getRecipe } from '../../src/core/ai/recipes/index.ts';

describe('recipe: ollama', () => {
  test('declares qwen3-embedding:4b with its native 2560d width', () => {
    const r = getRecipe('ollama');
    expect(r).toBeDefined();
    expect(r!.id).toBe('ollama');
    expect(r!.tier).toBe('openai-compat');
    expect(r!.implementation).toBe('openai-compatible');
    expect(r!.base_url_default).toBe('http://localhost:11434/v1');

    const embedding = r!.touchpoints.embedding!;
    expect(embedding.models).toContain('qwen3-embedding:4b');
    expect(embedding.dims_options).toContain(2560);
    expect(embedding.no_batch_cap).toBe(true);
  });
});
