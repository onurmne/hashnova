import React from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { Button } from './Button';
import { Modal } from './Modal';

interface ConfirmationDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  warningNote?: string;
  confirmLabel?: string;
  confirmVariant?: 'primary' | 'danger';
  children?: React.ReactNode;
}

export function ConfirmationDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  warningNote,
  confirmLabel,
  confirmVariant = 'primary',
  children,
}: ConfirmationDialogProps) {
  const { t } = useLanguage();

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      maxWidth="sm"
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onClose}>
            {t.common.cancel}
          </Button>
          <Button
            variant={confirmVariant}
            size="sm"
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel ?? t.common.confirm}
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <p className="text-sm text-slate-200 leading-relaxed">{description}</p>
        {children}
        {warningNote && (
          <div className="p-3 rounded-lg bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-xs text-[#FCD34D] leading-relaxed">
            {warningNote}
          </div>
        )}
      </div>
    </Modal>
  );
}
