// Shape of every environment*.ts file. The real files are gitignored:
// keep this interface and the *.sample files in sync when adding a key.

export interface Environment {
  production: boolean;
  /** Server URL: 'http://<direction>:<port>' */
  api: string;
  /** NCR service URL */
  ncrService: string;
  /** f29Bio service URL */
  f29bio: string;
  /** Hotjar ID */
  hotjarSiteId: string | number;
  /** Dx29 v2 URL */
  urlDxv2: string;
  /** Token used by test/demo logins */
  tokenTest: string;
}
