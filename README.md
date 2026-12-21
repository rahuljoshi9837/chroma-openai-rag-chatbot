# AI Movie Recommender

A command-line movie recommender built with TypeScript and the OpenAI API. Describe the kinds of movies you like, and the program ranks movies in its local catalogue by how closely their descriptions match your preferences.

## How it works

The recommender uses **text embeddings**: numerical representations of text that help compare its meaning with other text.

When you enter a preference:

1. The program sends your description to OpenAI and gets an embedding using `text-embedding-3-small`.
2. It loads the movie descriptions and their embeddings. If the movie embeddings have not been generated yet, it creates and saves them.
3. It compares your embedding with each movie embedding using a dot product.
4. It prints all movies, ordered from the highest similarity score to the lowest.

The scores are used for ranking within this catalogue; they are not ratings, percentages, or guarantees that you will enjoy a movie.

## Project structure

```text
Movies/
├── src/
│   └── emb/
│       ├── main.ts                  # OpenAI client and embedding helper
│       └── project/
│           ├── MovieRecommender.ts  # Command-line recommendation flow
│           ├── movies.json          # Movie titles and descriptions
│           ├── movieEmbeddings.json # Cached movie embeddings
│           └── similar.ts           # Similarity calculation helpers
├── package.json                     # Dependencies and npm start script
├── package-lock.json                # Locked dependency versions
└── tsconfig.json                    # TypeScript compiler settings

## Requirements

- Node.js 20.6 or later
- npm
- An OpenAI API key

## Setup

Install dependencies:

```bash
npm install