import { useCallback, useEffect, useRef } from 'react';
import type { ProjectItem } from '../data/portfolio';
import { ArrowUpRightIcon, CloseIcon } from './Icons';
import { ProjectMediaPanel } from './ProjectGraphics';

interface ProjectDialogProps {
  project: ProjectItem | null;
  onClose: () => void;
}

let cachedSupportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (cachedSupportsDisplayTransition !== undefined) return cachedSupportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  cachedSupportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return cachedSupportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.removeAttribute('data-closing');
      dialog.showModal();
    }
  }, [project]);

  const animateClose = useCallback(async () => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (dialog.open && !supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 400)),
        ]);
      }
      dialog.removeAttribute('data-closing');
    }

    if (dialog.open) {
      dialog.close();
    } else {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleNativeClose = () => {
      dialog.returnValue = '';
      dialog.removeAttribute('data-closing');
      onClose();
    };

    const handleCancel = (e: Event) => {
      e.preventDefault();
      void animateClose();
    };

    dialog.addEventListener('close', handleNativeClose);
    dialog.addEventListener('cancel', handleCancel);

    let cleanupOutside = () => {};
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          void animateClose();
        }
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupOutside = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleNativeClose);
      dialog.removeEventListener('cancel', handleCancel);
      cleanupOutside();
    };
  }, [animateClose, onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="case-study-dialog"
      aria-labelledby="dialog-project-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {project && (
        <div className="dialog-shell">
          <div className="dialog-header">
            <div>
              <p className="section-eyebrow">{project.category}</p>
              <h1 id="dialog-project-title" className="dialog-title">
                {project.title}
              </h1>
              <p className="dialog-subtitle">{project.subtitle}</p>
            </div>
            <button
              type="button"
              className="dialog-close-btn"
              onClick={() => void animateClose()}
              aria-label="Close project details"
              autoFocus
            >
              <CloseIcon />
            </button>
          </div>

          <div className="dialog-body">
            <ProjectMediaPanel project={project} />

            <div className="dialog-section">
              <h2>System Pipeline</h2>
              <div className="flow-row">
                {project.architectureNodes.map((node, i) => (
                  <span key={node} className="flow-chip">
                    {i + 1}. {node}
                  </span>
                ))}
              </div>
            </div>

            <div className="dialog-section">
              <h2>Overview &amp; Outcomes</h2>
              <p className="dialog-summary">{project.summary}</p>
              <ul className="clean-bullets">
                {project.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>

            <div className="dialog-section">
              <h2>Stack &amp; Source</h2>
              <div className="dialog-stack-footer">
                <ul className="pill-list">
                  {project.stack.map((tech) => (
                    <li key={tech} className="skill-pill">
                      {tech}
                    </li>
                  ))}
                </ul>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary"
                >
                  <span>View Source on GitHub</span>
                  <ArrowUpRightIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
