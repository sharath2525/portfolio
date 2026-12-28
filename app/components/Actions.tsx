'use client';
import Image from 'next/image';
import { useRef, useState, type ReactNode } from 'react';
import { Copy, Expand, X } from 'lucide-react';

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Copied');
    } catch {
      setStatus('Select the address above to copy it.');
    }
  }
  return (
    <button className="copy-email" onClick={copy}>
      <Copy size={14} aria-hidden />
      <span aria-live="polite">{status || 'Copy email'}</span>
    </button>
  );
}

export function Preview({
  title,
  image,
  children,
}: {
  title: string;
  image: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <a
        href={image}
        target="_blank"
        rel="noreferrer"
        className="preview"
        aria-label={'Enlarge ' + title + ' preview'}
        aria-haspopup="dialog"
        onClick={(e) => {
          if (
            e.metaKey ||
            e.shiftKey ||
            e.ctrlKey ||
            e.altKey ||
            !dialog.current?.showModal
          )
            return;
          e.preventDefault();
          dialog.current.showModal();
        }}
      >
        {children}
        <span className="expand">
          <Expand size={15} aria-hidden />
        </span>
      </a>
      <dialog
        className="viewer"
        ref={dialog}
        aria-label={title + ' preview'}
        closedby="any"
      >
        <div className="viewer-bar">
          <strong>{title}</strong>
          <a className="text" href={image} target="_blank" rel="noreferrer">
            Full size ↗
          </a>
          <button
            aria-label="Close preview"
            onClick={() => dialog.current?.close()}
          >
            <X size={19} />
          </button>
        </div>
        <Image
          unoptimized
          width={1600}
          height={900}
          style={{ height: 'auto' }}
          src={image}
          loading="lazy"
          alt={title + ' project preview'}
        />
      </dialog>
    </>
  );
}
