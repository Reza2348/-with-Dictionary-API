import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { client } from "../../lib/axiox";

const Index = () => {
  const [word, setWord] = useState("");
  const [filter, setFilter] = useState("");

  const {
    data: dictData,
    isLoading: dictLoading,
    error: dictError,
  } = useQuery({
    queryKey: ["dictionary", word],
    queryFn: async () => {
      const { data } = await axios.get(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
      );
      return data[0];
    },
    enabled: !!word,
  });
  const { data: imageData, isLoading: imgLoading } = useQuery({
    queryKey: ["unsplash", word],
    queryFn: async () => {
      const { data } = await client.get("/search/photos", {
        params: { query: word, per_page: 1 },
      });
      return data.results[0]?.urls?.small;
    },
    enabled: !!word,
  });

  const synonyms =
    dictData?.meanings?.flatMap((m) => [
      ...(m.synonyms || []),
      ...(m.definitions?.flatMap((d) => d.synonyms || []) || []),
    ]) || [];

  const filteredSynonyms = synonyms.filter((syn) =>
    syn.toLowerCase().includes(filter.toLowerCase())
  );

  const firstMeaning = dictData?.meanings?.[0]?.definitions?.[0]?.definition;

  return (
    <div className="p-4 max-w-md mx-auto">
      <input
        type="text"
        placeholder="Type a word..."
        className="border p-2 w-full mb-2 rounded"
        onChange={(e) => setWord(e.target.value.trim())}
      />

      {dictLoading && <p>Loading definition…</p>}
      {dictError && <p className="text-red-500">Word not found.</p>}

      {dictData && (
        <div className="bg-gray-100 p-4 rounded shadow">
          <h2 className="text-xl font-semibold mb-2">{dictData.word}</h2>
          {firstMeaning && (
            <p>
              <strong>Meaning:</strong> {firstMeaning}
            </p>
          )}

          <h3 className="mt-2 font-medium">Synonyms:</h3>
          <ul className="list-disc list-inside">
            {filteredSynonyms.length > 0 ? (
              filteredSynonyms.map((syn) => <li key={syn}>{syn}</li>)
            ) : (
              <li>No synonyms found.</li>
            )}
          </ul>

          {imgLoading && <p>Loading image…</p>}
          {imageData && (
            <img
              src={imageData}
              alt={dictData.word}
              className="mt-4 rounded shadow"
            />
          )}
        </div>
      )}
    </div>
  );
};

export default Index;
