import React from 'react';
import { Buffer } from 'node:buffer';
import { PassThrough } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App.jsx';

export function render(url) {
  return new Promise((resolve, reject) => {
    const helmetContext = {};
    const chunks = [];
    let didError = false;
    let firstError = null;

    const stream = new PassThrough();
    stream.on('data', (chunk) => chunks.push(chunk));
    stream.on('end', () => {
      if (didError && firstError) {
        reject(firstError);
        return;
      }
      resolve({
        html: Buffer.concat(chunks).toString('utf-8'),
        helmet: helmetContext.helmet,
      });
    });
    stream.on('error', reject);

    const { pipe } = renderToPipeableStream(
      <React.StrictMode>
        <StaticRouter location={url}>
          <AppShell helmetContext={helmetContext} />
        </StaticRouter>
      </React.StrictMode>,
      {
        onAllReady() {
          pipe(stream);
        },
        onShellError(err) {
          didError = true;
          firstError = err;
          reject(err);
        },
        onError(err) {
          didError = true;
          if (!firstError) firstError = err;
          console.error(`[SSR error on ${url}]:`, err);
        },
      }
    );
  });
}
