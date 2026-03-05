/**
 * ExternalBlob — wrapper for binary data that can be uploaded or referenced by URL.
 * Mirrors the blob-storage component API used throughout the app.
 */
export class ExternalBlob {
  private readonly _bytes: Uint8Array | null;
  private readonly _url: string | null;
  private _onProgress: ((percentage: number) => void) | null = null;

  private constructor(bytes: Uint8Array | null, url: string | null) {
    this._bytes = bytes;
    this._url = url;
  }

  static fromBytes(bytes: Uint8Array): ExternalBlob {
    return new ExternalBlob(bytes, null);
  }

  static fromURL(url: string): ExternalBlob {
    return new ExternalBlob(null, url);
  }

  withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob {
    const clone = new ExternalBlob(this._bytes, this._url);
    clone._onProgress = onProgress;
    return clone;
  }

  async getBytes(): Promise<Uint8Array> {
    if (this._bytes !== null) {
      this._onProgress?.(100);
      return this._bytes;
    }
    if (this._url !== null) {
      const response = await fetch(this._url);
      const buffer = await response.arrayBuffer();
      this._onProgress?.(100);
      return new Uint8Array(buffer);
    }
    throw new Error("ExternalBlob has no source");
  }

  getDirectURL(): string {
    if (this._url !== null) return this._url;
    if (this._bytes !== null) {
      const blob = new Blob([this._bytes.buffer as ArrayBuffer]);
      return URL.createObjectURL(blob);
    }
    throw new Error("ExternalBlob has no source");
  }
}
