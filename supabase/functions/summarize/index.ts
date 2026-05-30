import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

// Simple summarization algorithm using extractive summarization
function extractSentences(text: string): string[] {
  return text.match(/[^.!?]+[.!?]+/g) || [text];
}

function calculateSentenceScore(sentence: string, wordFreq: Map<string, number>): number {
  const words = sentence.toLowerCase().split(/\s+/);
  let score = 0;
  words.forEach(word => {
    const cleanWord = word.replace(/[^a-z]/g, '');
    if (cleanWord && wordFreq.has(cleanWord)) {
      score += wordFreq.get(cleanWord) || 0;
    }
  });
  return score / (words.length || 1);
}

function getWordFrequency(text: string): Map<string, number> {
  const words = text.toLowerCase().split(/\s+/);
  const freq = new Map<string, number>();
  const stopWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'must', 'shall', 'can', 'need', 'dare', 'ought', 'used', 'it', 'its', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'we', 'they', 'what', 'which', 'who', 'whom', 'when', 'where', 'why', 'how']);

  words.forEach(word => {
    const cleanWord = word.replace(/[^a-z]/g, '');
    if (cleanWord && cleanWord.length > 2 && !stopWords.has(cleanWord)) {
      freq.set(cleanWord, (freq.get(cleanWord) || 0) + 1);
    }
  });

  return freq;
}

function summarizeText(text: string, mode: string): string {
  const sentences = extractSentences(text);

  if (sentences.length <= 2) return text;

  const wordFreq = getWordFrequency(text);
  const scoredSentences = sentences.map((sentence, index) => ({
    sentence,
    score: calculateSentenceScore(sentence, wordFreq),
    index
  }));

  scoredSentences.sort((a, b) => b.score - a.score);

  let numSentences: number;
  switch (mode) {
    case 'Brief':
      numSentences = Math.max(2, Math.ceil(sentences.length * 0.15));
      break;
    case 'Detailed':
      numSentences = Math.max(5, Math.ceil(sentences.length * 0.5));
      break;
    default: // Standard
      numSentences = Math.max(3, Math.ceil(sentences.length * 0.3));
  }

  const topSentences = scoredSentences
    .slice(0, numSentences)
    .sort((a, b) => a.index - b.index)
    .map(s => s.sentence);

  return topSentences.join(' ');
}

function calculateReadability(text: string): number {
  const words = text.split(/\s+/).length;
  const sentences = (text.match(/[.!?]+/g) || []).length || 1;
  const syllables = text.toLowerCase().match(/[aeiouy]+/g)?.reduce((count, match) => count + match.length, 0) || words;

  // Flesch Reading Ease
  const score = 206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words);
  return Math.max(0, Math.min(100, score));
}

function extractKeywords(text: string): { keyword: string; frequency: number }[] {
  const wordFreq = getWordFrequency(text);
  const keywords = Array.from(wordFreq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([keyword, frequency]) => ({ keyword, frequency }));

  return keywords;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { text, mode = 'Standard' } = await req.json();

    if (!text || typeof text !== 'string') {
      return new Response(
        JSON.stringify({ error: 'Text is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const summary = summarizeText(text, mode);
    const originalWordCount = text.split(/\s+/).filter(w => w.length > 0).length;
    const summaryWordCount = summary.split(/\s+/).filter(w => w.length > 0).length;
    const compressionRatio = originalWordCount > 0
      ? Math.round(((originalWordCount - summaryWordCount) / originalWordCount) * 100)
      : 0;
    const readingTimeSaved = Math.round(((originalWordCount - summaryWordCount) / 200 + Number.EPSILON) * 10) / 10;
    const readabilityScore = Math.round(calculateReadability(summary) * 10) / 10;
    const keywords = extractKeywords(text);

    return new Response(
      JSON.stringify({
        summary,
        originalWordCount,
        summaryWordCount,
        compressionRatio,
        readingTimeSaved,
        readabilityScore,
        keywords,
        mode
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Internal server error', message: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
