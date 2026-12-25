# ChromaDB + OpenAI RAG Demo

A small TypeScript command-line example of retrieval-augmented generation (RAG). It stores sample information in ChromaDB, retrieves the most relevant document for a question, and asks OpenAI to answer using that context.

## How it works

1. Connects to a ChromaDB server at `http://localhost:8000`.
2. Creates or reuses the `personal-infos` collection.
3. Generates OpenAI embeddings for three sample documents and upserts them into the collection.
4. Embeds a sample question and retrieves the closest document.
5. Sends the retrieved context and question to the OpenAI chat model and prints the answer.

The custom embedding function uses OpenAI's `text-embedding-3-small` model. The question and chat model are currently set in `src/chroma/RelevantInfo.ts`.

## Requirements

- Node.js 20.6 or later and npm
- A running ChromaDB server reachable at `http://localhost:8000`
- An OpenAI API key
- Python and the ChromaDB Python package only if you use the local server command below

## Setup

Install the Node.js dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```env
OPENAI_API_KEY=your_openai_api_key
```

The `.env` file is ignored by Git; do not commit your API key.

### Start a local ChromaDB server

If you do not already have a ChromaDB server, install the Python package and start the local server in a separate terminal:

```bash
python -m pip install chromadb
chroma run --path ./chroma_data
```

The server should be available at `http://localhost:8000`.

## Run

With the ChromaDB server running and `.env` configured:

```bash
npm start
```

The collection uses `getOrCreateCollection` and documents are written with `upsert`, so rerunning the example reuses the collection and updates records with the same IDs.

## Project structure

```text
src/
└── chroma/
    ├── RelevantInfo.ts            # Creates the collection, stores sample info, and answers a question
    └── openAIEmbeddingFunction.ts # Converts text to OpenAI embeddings for ChromaDB
package.json                       # Dependencies and npm start script
tsconfig.json                      # TypeScript compiler settings
```
