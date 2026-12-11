import { useCallback, useEffect, useRef } from 'react';
import { CloseIcon } from './Icons';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxDialogProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export function ImageLightboxDialog({ image, onClose }: ImageLightboxDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (image && !dialog.open) {
      dialog.showModal();
    }
  }, [image]);

  const closeDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    } else {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onNativeClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', onNativeClose);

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
        if (pressedOutside && isOutside(e)) closeDialog();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      cleanupOutside = () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', onNativeClose);
      cleanupOutside();
    };
  }, [closeDialog, onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="case-study-dialog lightbox-dialog"
      aria-labelledby="lightbox-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {image && (
        <div className="lightbox-shell">
          <div className="dialog-header">
            <h1 id="lightbox-title" className="lightbox-heading">
              {image.caption ?? 'Preview'}
            </h1>
            <button
              type="button"
              className="dialog-close-btn"
              onClick={closeDialog}
              aria-label="Close image preview"
              autoFocus
            >
              <CloseIcon />
            </button>
          </div>
          <div className="lightbox-media-wrap">
            <img src={image.src} alt={image.alt} referrerPolicy="no-referrer" className="lightbox-img" />
          </div>
        </div>
      )}
    </dialog>
  );
}
