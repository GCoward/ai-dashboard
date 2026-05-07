'use client';

import { FileUpload } from '../components/FileUpload/FileUpload';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <section className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-200">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold text-slate-900">Secure Serverless Asset Manager</h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Upload your assets with secure access patterns and AWS S3-ready architecture.
          </p>
        </header>

        <FileUpload
          onFilesChange={(files) => {
            console.log('Files submitted for upload', files);
          }}
        />
      </section>
    </main>
  );
}
