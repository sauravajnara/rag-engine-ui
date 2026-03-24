export interface QueryResponse {
  answer: string;
}

export interface RagResponse {
  answer: string;
  retrievedChunks: string[];
  faithfulness: number;
  answerRelevancy: number;
}

export interface RagStats {
  avgFaithfulness: number;
  avgAnswerRelevancy: number;
  avgLatencyMs: number;
  avgChunkScore: number;
  totalQueries: number;
}

export interface IngestedDocument {
  id: number;
  filename: string;
  chunkCount: number;
  status: string;
  uploadedAt: string;
}

export interface UploadResponse {
  message: string;
}
