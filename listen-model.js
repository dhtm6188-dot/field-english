// Match forms by context. In particular, 'd and 's each have more than one expansion.
function matchesTranscript(example, input) {
  const normalize = (value) =>
    value
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[^a-z0-9' ]/g, " ")
      .replace(/'/g, "")
      .trim()
      .replace(/\s+/g, " ");
  const expected = example.line[0].replaceAll("*", "");
  const forms = [expected, example.informal, ...(example.accept || [])].filter(
    Boolean,
  );
  if (example.expanded)
    forms.push(example.line[0].replace(/\*.*?\*/, example.expanded));
  const contractions = {
    "i'm": "i am",
    "i've": "i have",
    "you've": "you have",
    "we're": "we are",
    "don't": "do not",
    "can't": "cannot",
    "i'll": "i will",
    "you're": "you are",
    "that's": "that is",
    "it's": "it is",
    "where's": "where is",
    "here's": "here is",
    "what's": "what is",
    "let's": "let us",
  };
  const expand = (s) =>
    s.toLowerCase().replace(/[a-z]+'[a-z]+/g, (k) => contractions[k] || k);
  const answer = normalize(input);
  return forms.some(
    (s) => answer === normalize(s) || answer === normalize(expand(s)),
  );
}

// Keep a gap answer local to its marked span. Expanded forms depend on the whole sentence.
function matchesGap(example, answer) {
  const [before, , after] = example.line[0].split("*");
  return matchesTranscript(example, before + answer.trim() + after);
}
