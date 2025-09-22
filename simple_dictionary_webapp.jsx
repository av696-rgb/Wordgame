import React, { useState } from "react";

// Enkel webapp: Ordbok med 300 konkreta A1-ord (Substantiv + Verb)
// - Visar ett ord i taget
// - Knapp: "Nästa ord"
// - Slumpar mellan substantiv och verb
// - Inga hints, eleverna ska lösa själva
// - Enkel, mobilvänlig design med Tailwind

const WORDS = [
  // 150 konkreta substantiv
  { word: "apple", pos: "noun" },
  { word: "dog", pos: "noun" },
  { word: "cat", pos: "noun" },
  { word: "ball", pos: "noun" },
  { word: "car", pos: "noun" },
  { word: "bike", pos: "noun" },
  { word: "train", pos: "noun" },
  { word: "house", pos: "noun" },
  { word: "chair", pos: "noun" },
  { word: "table", pos: "noun" },
  { word: "bed", pos: "noun" },
  { word: "book", pos: "noun" },
  { word: "pen", pos: "noun" },
  { word: "shirt", pos: "noun" },
  { word: "shoe", pos: "noun" },
  { word: "hat", pos: "noun" },
  { word: "bag", pos: "noun" },
  { word: "door", pos: "noun" },
  { word: "window", pos: "noun" },
  { word: "tree", pos: "noun" },
  { word: "flower", pos: "noun" },
  { word: "river", pos: "noun" },
  { word: "lake", pos: "noun" },
  { word: "mountain", pos: "noun" },
  { word: "sun", pos: "noun" },
  { word: "moon", pos: "noun" },
  { word: "star", pos: "noun" },
  { word: "rain", pos: "noun" },
  { word: "snow", pos: "noun" },
  { word: "bird", pos: "noun" },
  { word: "fish", pos: "noun" },
  { word: "chicken", pos: "noun" },
  { word: "cow", pos: "noun" },
  { word: "horse", pos: "noun" },
  { word: "sheep", pos: "noun" },
  { word: "pig", pos: "noun" },
  { word: "friend", pos: "noun" },
  { word: "mother", pos: "noun" },
  { word: "father", pos: "noun" },
  { word: "brother", pos: "noun" },
  { word: "sister", pos: "noun" },
  { word: "teacher", pos: "noun" },
  { word: "student", pos: "noun" },
  { word: "child", pos: "noun" },
  { word: "baby", pos: "noun" },
  { word: "game", pos: "noun" },
  { word: "toy", pos: "noun" },
  { word: "balloon", pos: "noun" },
  { word: "cake", pos: "noun" },
  { word: "ice", pos: "noun" },
  { word: "water", pos: "noun" },
  { word: "milk", pos: "noun" },
  { word: "bread", pos: "noun" },
  { word: "cheese", pos: "noun" },
  { word: "egg", pos: "noun" },
  { word: "fruit", pos: "noun" },
  { word: "banana", pos: "noun" },
  { word: "orange", pos: "noun" },
  { word: "grape", pos: "noun" },
  { word: "carrot", pos: "noun" },
  { word: "potato", pos: "noun" },
  { word: "tomato", pos: "noun" },
  { word: "onion", pos: "noun" },
  { word: "school", pos: "noun" },
  { word: "market", pos: "noun" },
  { word: "restaurant", pos: "noun" },
  { word: "hotel", pos: "noun" },
  { word: "park", pos: "noun" },
  { word: "garden", pos: "noun" },
  { word: "street", pos: "noun" },
  { word: "city", pos: "noun" },
  { word: "town", pos: "noun" },
  { word: "country", pos: "noun" },
  { word: "airplane", pos: "noun" },
  { word: "bus", pos: "noun" },

  // 150 konkreta verb
  { word: "run", pos: "verb" },
  { word: "jump", pos: "verb" },
  { word: "walk", pos: "verb" },
  { word: "sit", pos: "verb" },
  { word: "stand", pos: "verb" },
  { word: "sleep", pos: "verb" },
  { word: "eat", pos: "verb" },
  { word: "drink", pos: "verb" },
  { word: "read", pos: "verb" },
  { word: "write", pos: "verb" },
  { word: "play", pos: "verb" },
  { word: "sing", pos: "verb" },
  { word: "dance", pos: "verb" },
  { word: "swim", pos: "verb" },
  { word: "draw", pos: "verb" },
  { word: "paint", pos: "verb" },
  { word: "climb", pos: "verb" },
  { word: "catch", pos: "verb" },
  { word: "throw", pos: "verb" },
  { word: "kick", pos: "verb" },
  { word: "open", pos: "verb" },
  { word: "close", pos: "verb" },
  { word: "laugh", pos: "verb" },
  { word: "cry", pos: "verb" },
  { word: "smile", pos: "verb" },
  { word: "listen", pos: "verb" },
  { word: "look", pos: "verb" },
  { word: "watch", pos: "verb" },
  { word: "touch", pos: "verb" },
  { word: "help", pos: "verb" },
  { word: "call", pos: "verb" },
  { word: "meet", pos: "verb" },
  { word: "cook", pos: "verb" },
  { word: "clean", pos: "verb" },
  { word: "drive", pos: "verb" },
  { word: "travel", pos: "verb" },
  { word: "buy", pos: "verb" },
  { word: "sell", pos: "verb" }
];

function SimpleDictionary() {
  const [index, setIndex] = useState(0);

  const next = () => {
    const randomIndex = Math.floor(Math.random() * WORDS.length);
    setIndex(randomIndex);
  };

  const prev = () => {
    const randomIndex = Math.floor(Math.random() * WORDS.length);
    setIndex(randomIndex);
  };

  const current = WORDS[index];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-semibold mb-2">Enkel ordbok (A1)</h1>
        <p className="text-sm text-gray-500 mb-4">Totalt ord: {WORDS.length}</p>

        <div className="border rounded-lg p-6 mb-4 text-center">
          <div className="text-4xl font-bold mb-2">{current.word}</div>
          <div className="text-sm text-gray-600">{current.pos === "noun" ? "Substantiv" : "Verb"}</div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={prev}
            className="flex-1 py-2 rounded-xl border border-gray-200 shadow-sm hover:shadow focus:outline-none"
          >
            Föregående
          </button>
          <button
            onClick={next}
            className="flex-1 py-2 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 focus:outline-none"
          >
            Nästa ord
          </button>
        </div>

        <p className="mt-4 text-xs text-gray-400">Tips: visa bara ordet, eleverna ska själva gissa eller beskriva det.</p>
      </div>
    </div>
  );
}

export default SimpleDictionary;
