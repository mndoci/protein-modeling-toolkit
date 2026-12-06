import { useEffect, useId, useRef, type KeyboardEvent } from 'react';
import { SAMPLES } from '../lib/samples';
import { CloseIcon } from './Icons';

const REPO_URL = 'https://github.com/mndoci/protein-modeling-toolkit';
const LICENSE_URL = `${REPO_URL}/blob/main/LICENSE`;

interface Props {
  onClose: () => void;
}

/** Modal "About" dialog. Esc, the Close button and a backdrop click all call onClose. */
export function AboutDialog({ onClose }: Props) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Move focus into the dialog on open. The opener restores focus on close.
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onClose();
    } else if (e.key === 'Tab') {
      // The Close button is the first focusable element and the last link is the final one.
      const links = dialogRef.current?.querySelectorAll<HTMLElement>('a[href]');
      const first = closeRef.current;
      const last = links?.[links.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  return (
    <div
      className="modal-backdrop"
      data-testid="about-backdrop"
      // Only a click on the backdrop itself, not one that bubbles up from the dialog.
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="modal glass"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={onKeyDown}
      >
        <div className="modal-head">
          <h2 id={titleId}>About Molecular Viewer</h2>
          <button
            ref={closeRef}
            type="button"
            className="icon-btn"
            aria-label="Close"
            title="Close"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="modal-body">
          <p>
            A 3D protein structure viewer that runs in your browser. Colour by secondary structure,
            switch display styles, and save an image or a link to what you see.
          </p>

          <h3>What it opens</h3>
          <ul>
            <li>{SAMPLES.length} bundled sample structures</li>
            <li>Any PDB ID from RCSB PDB</li>
            <li>
              <code>.pdb</code> or <code>.cif</code> files from your computer (drop one on the page
              or use Open file)
            </li>
          </ul>

          <h3>Controls</h3>
          <ul>
            <li>Rotate: drag</li>
            <li>Zoom: scroll, or pinch on a touch screen</li>
            <li>Hover over an atom or residue to see its label</li>
            <li>Copy share link: copies a link to the current structure and display settings</li>
          </ul>

          <h3>Credits</h3>
          <p>
            Rendering by{' '}
            <a href="https://3dmol.csb.pitt.edu/" target="_blank" rel="noreferrer">
              3Dmol.js
            </a>
            . Structures from the{' '}
            <a href="https://www.rcsb.org/" target="_blank" rel="noreferrer">
              RCSB PDB
            </a>
            .
          </p>

          <p>
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              GitHub repository
            </a>
            {' · '}
            <a href={LICENSE_URL} target="_blank" rel="noreferrer">
              Apache-2.0 license
            </a>
          </p>
        </div>

        <p className="modal-foot muted" data-testid="about-version">
          Version {__APP_VERSION__} · built {__BUILD_DATE__}
        </p>
      </div>
    </div>
  );
}
