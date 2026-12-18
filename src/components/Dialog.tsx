import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { copy, type LocalProps } from '../data/profile';

type DialogProps = LocalProps & {
  dismiss: () => void;
  kind: 'clip' | 'certificate' | 'zoom';
  children: ReactNode;
};
export function Dialog({ lang, children, dismiss, kind }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const previous = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      className={'viewer ' + kind}
      aria-labelledby="viewer-title"
      onCancel={(e) => {
        e.preventDefault();
        dismiss();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div className="viewer-panel">
        <button
          type="button"
          onClick={dismiss}
          className="icon-button dismiss"
          aria-label={copy[lang].close}
        >
          <X size={23} aria-hidden="true" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
