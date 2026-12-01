import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { ModalDataMap, ModalName } from './modalTypes';

type ModalState = { name: null; data: null } | { name: ModalName; data: unknown };

type ModalContextValue = {
  activeModal: ModalState;
  openModal: <K extends ModalName>(name: K, data: ModalDataMap[K]) => void;
  closeModal: () => void;
};

export type UseModalReturn = {
  openModal: <K extends ModalName>(name: K, data: ModalDataMap[K]) => void;
  closeModal: () => void;
  isModalOpen: (name: ModalName) => boolean;
  isAnyOpen: boolean;
};

const defaultState: { name: null; data: null } = { name: null, data: null };

const ModalContext = createContext<ModalContextValue | null>(null);
ModalContext.displayName = 'ModalContext';

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeModal, setActiveModal] = useState<ModalState>(defaultState);

  const openModal = useCallback(<K extends ModalName>(name: K, data: ModalDataMap[K]) => {
    setActiveModal({ name, data: data ?? null });
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(defaultState);
  }, []);

  const value = useMemo(
    () => ({ activeModal, openModal, closeModal }),
    [activeModal, openModal, closeModal],
  );

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>;
};

const noProviderFallback: UseModalReturn = {
  openModal: () => {},
  closeModal: () => {},
  isModalOpen: () => false,
  isAnyOpen: false,
};

export const useModal = (): UseModalReturn => {
  const ctx = useContext(ModalContext);
  const isModalOpen = useCallback(
    (name: ModalName) => ctx?.activeModal.name === name,
    [ctx?.activeModal.name],
  );
  if (!ctx) {
    return noProviderFallback;
  }
  return {
    openModal: ctx.openModal,
    closeModal: ctx.closeModal,
    isModalOpen,
    isAnyOpen: ctx.activeModal.name !== null,
  };
};

export const useModalData = <K extends ModalName>(name: K): ModalDataMap[K] | null => {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    return null;
  }
  const { activeModal } = ctx;
  if (activeModal.name !== name) return null;
  // ModalState stores data as unknown so a single state shape can hold any modal's data.
  // The cast is safe by design: openModal<K> enforces ModalDataMap[K] at the write side,
  // so name and data are always consistent once entries are narrowed from unknown.
  return activeModal.data as ModalDataMap[K];
};
