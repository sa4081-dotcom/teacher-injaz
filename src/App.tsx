import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeftRight, Menu } from 'lucide-react';
import { AboutAppView } from './components/AboutAppView';
import { ConfirmModal } from './components/ConfirmModal';
import { CoverSection } from './components/CoverSection';
import { DashboardView } from './components/DashboardView';
import { DeveloperFooter } from './components/DeveloperFooter';
import { ItemModal } from './components/ItemModal';
import { LightboxModal } from './components/LightboxModal';
import { OfflineBanner } from './components/OfflineBanner';
import { PrintPortfolio } from './components/PrintPortfolio';
import { QuickAddModal } from './components/QuickAddModal';
import { SectionCrudView } from './components/SectionCrudView';
import { Sidebar } from './components/Sidebar';
import { Toast, ToastMessage } from './components/Toast';
import { WelcomeScreen } from './components/WelcomeScreen';
import { getLabels, getSectionDefinitions } from './lib/i18n';
import {
  calculateCompletion,
  exportPortfolioJson,
  loadPortfolioState,
  savePortfolioState,
  validateImportedPortfolio,
} from './lib/storage';
import {
  CoverData,
  Gender,
  ListSectionId,
  PortfolioEntry,
  PortfolioState,
  PrintConfig,
  ProfileData,
  SectionId,
  VisionCoreData,
} from './types/portfolio';

export default function App() {
  const [state, setState] = useState<PortfolioState>(() => loadPortfolioState());
  const [activeSection, setActiveSection] = useState<SectionId>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Modals
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [itemModalState, setItemModalState] = useState<{
    open: boolean;
    sectionId: ListSectionId;
    entry: PortfolioEntry | null;
  }>({ open: false, sectionId: 'lessons', entry: null });
  const [deleteTarget, setDeleteTarget] = useState<{
    sectionId: ListSectionId;
    entry: PortfolioEntry;
  } | null>(null);
  const [pendingImportState, setPendingImportState] = useState<PortfolioState | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);

  // Print mode
  const [printConfig, setPrintConfig] = useState<PrintConfig>({ mode: 'full' });

  // Toast feedback
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const showToast = useCallback((text: string, tone: 'success' | 'error' = 'success') => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), text, tone });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  // Derive localized gender-adaptive strings
  const effectiveGender: Gender = state.gender ?? 'male';
  const labels = useMemo(() => getLabels(effectiveGender), [effectiveGender]);
  const sections = useMemo(() => getSectionDefinitions(effectiveGender), [effectiveGender]);
  const completion = useMemo(() => calculateCompletion(state), [state]);

  // Keep HTML document title synced with active gender
  useEffect(() => {
    if (state.gender) {
      document.title = labels.appTitle;
    } else {
      document.title = 'ملف إنجاز المعلم والمعلمة';
    }
  }, [state.gender, labels.appTitle]);

  // Auto-save strictly to localStorage on this device only
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!state.gender) return;
    const result = savePortfolioState(state);
    if (!result.ok && result.error === 'quota') {
      showToast(labels.storageFullToast, 'error');
    }
  }, [state, labels.storageFullToast, showToast]);

  // Keyboard Escape handler for modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (lightbox) setLightbox(null);
      else if (deleteTarget) setDeleteTarget(null);
      else if (pendingImportState) setPendingImportState(null);
      else if (itemModalState.open) setItemModalState((p) => ({ ...p, open: false }));
      else if (quickAddOpen) setQuickAddOpen(false);
      else if (mobileMenuOpen) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox, deleteTarget, pendingImportState, itemModalState.open, quickAddOpen, mobileMenuOpen]);

  // Restore full print config after browser print closes
  useEffect(() => {
    const handleAfterPrint = () => {
      setPrintConfig({ mode: 'full' });
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => window.removeEventListener('afterprint', handleAfterPrint);
  }, []);

  const triggerPrint = useCallback((config: PrintConfig) => {
    setPrintConfig(config);
    window.setTimeout(() => {
      window.print();
    }, 120);
  }, []);

  const handleSelectGender = useCallback((gender: Gender) => {
    setState((prev) => ({
      ...prev,
      gender,
      lastSavedAt: new Date().toISOString(),
    }));
  }, []);

  const handleToggleGender = useCallback(() => {
    const nextGender: Gender = effectiveGender === 'male' ? 'female' : 'male';
    handleSelectGender(nextGender);
    const nextLabels = getLabels(nextGender);
    showToast(nextLabels.roleSwitchedToast, 'success');
  }, [effectiveGender, handleSelectGender, showToast]);

  const handleUpdateCover = useCallback(
    (updates: Partial<CoverData>, marksVisionCustomized = false) => {
      setState((prev) => ({
        ...prev,
        lastSavedAt: new Date().toISOString(),
        cover: { ...prev.cover, ...updates },
        customizedFlags: marksVisionCustomized
          ? { ...prev.customizedFlags, coverVision: true }
          : prev.customizedFlags,
      }));
    },
    []
  );

  const handleUpdateProfile = useCallback(
    (updates: Partial<ProfileData>, markBioCustomized = false) => {
      setState((prev) => ({
        ...prev,
        lastSavedAt: new Date().toISOString(),
        profile: { ...prev.profile, ...updates },
        customizedFlags: markBioCustomized
          ? { ...prev.customizedFlags, profileBio: true }
          : prev.customizedFlags,
      }));
    },
    []
  );

  const handleUpdateVisionCore = useCallback((updates: Partial<VisionCoreData>) => {
    setState((prev) => ({
      ...prev,
      lastSavedAt: new Date().toISOString(),
      visionCore: { ...prev.visionCore, ...updates },
      customizedFlags: { ...prev.customizedFlags, visionCore: true },
    }));
  }, []);

  const handleSaveEntry = useCallback(
    (entry: PortfolioEntry, isEdit: boolean) => {
      const targetSection = itemModalState.sectionId;
      setState((prev) => {
        const currentList = prev.sections[targetSection] || [];
        const updatedList = isEdit
          ? currentList.map((item) => (item.id === entry.id ? entry : item))
          : [entry, ...currentList];
        return {
          ...prev,
          lastSavedAt: new Date().toISOString(),
          sections: {
            ...prev.sections,
            [targetSection]: updatedList,
          },
        };
      });
      setItemModalState((prev) => ({ ...prev, open: false, entry: null }));
      showToast(isEdit ? labels.updatedToast : labels.addedToast, 'success');
    },
    [itemModalState.sectionId, labels.addedToast, labels.updatedToast, showToast]
  );

  const handleConfirmDelete = useCallback(() => {
    if (!deleteTarget) return;
    setState((prev) => ({
      ...prev,
      lastSavedAt: new Date().toISOString(),
      sections: {
        ...prev.sections,
        [deleteTarget.sectionId]: prev.sections[deleteTarget.sectionId].filter(
          (item) => item.id !== deleteTarget.entry.id
        ),
      },
    }));
    setDeleteTarget(null);
    showToast(labels.deletedToast, 'success');
  }, [deleteTarget, labels.deletedToast, showToast]);

  const handleExportData = useCallback(() => {
    exportPortfolioJson(state);
    showToast(labels.exportedToast, 'success');
  }, [state, labels.exportedToast, showToast]);

  const handleImportFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          const validated = validateImportedPortfolio(parsed);
          if (!validated) {
            showToast(labels.importErrorToast, 'error');
            return;
          }
          setPendingImportState(validated);
        } catch {
          showToast(labels.importErrorToast, 'error');
        }
      };
      reader.onerror = () => showToast(labels.importErrorToast, 'error');
      reader.readAsText(file);
      if (importInputRef.current) importInputRef.current.value = '';
    },
    [labels.importErrorToast, showToast]
  );

  const handleConfirmImport = useCallback(() => {
    if (!pendingImportState) return;
    setState(pendingImportState);
    setPendingImportState(null);
    setActiveSection('dashboard');
    showToast(labels.importedToast, 'success');
  }, [pendingImportState, labels.importedToast, showToast]);

  // First-time Welcome Screen when gender is not yet selected
  if (!state.gender) {
    return <WelcomeScreen onSelect={handleSelectGender} />;
  }

  const activeSectionDef =
    activeSection === 'dashboard' || activeSection === 'about'
      ? null
      : sections.find((s) => s.id === activeSection) || null;

  const modalSectionDef =
    sections.find((s) => s.id === itemModalState.sectionId) || sections[4];

  return (
    <>
      {/* Hidden JSON File Input for Import */}
      <input
        ref={importInputRef}
        type="file"
        accept="application/json,.json"
        onChange={handleImportFileChange}
        className="hidden no-print"
      />

      {/* Interactive App Shell */}
      <div className="min-h-screen flex bg-[#F6F8FB] no-print">
        <Sidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          sections={sections}
          labels={labels}
          state={state}
          completionStatus={completion.sectionStatus}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <div className="flex-1 flex flex-col min-w-0 min-h-screen">
          <OfflineBanner message={labels.offlineModeNotice} />

          {/* Clean Top Bar with persistent Male/Female switch button */}
          <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="فتح القائمة الجانبية"
                className="lg:hidden p-2 -mr-2 rounded-xl text-slate-600 hover:bg-slate-100 cursor-pointer shrink-0"
              >
                <Menu className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveSection('dashboard')}
                className="font-display font-bold text-base sm:text-lg text-[#0F1A3A] whitespace-nowrap truncate cursor-pointer"
              >
                {labels.appTitle}
              </button>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleToggleGender}
                title={labels.switchRoleTitle}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E9D8B0] bg-[#FBF8F0] hover:bg-[#F5EFE0] text-xs font-semibold text-[#172554] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeftRight className="w-3.5 h-3.5 text-[#9E7C38]" />
                {labels.switchRoleShort}
              </button>
            </div>
          </header>

          {/* Main Workspace */}
          <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {activeSection === 'dashboard' && (
              <DashboardView
                state={state}
                labels={labels}
                sections={sections}
                completion={completion}
                onNavigate={setActiveSection}
                onQuickAdd={() => setQuickAddOpen(true)}
                onPrintFull={() => triggerPrint({ mode: 'full' })}
                onExport={handleExportData}
                onTriggerImport={() => importInputRef.current?.click()}
              />
            )}

            {activeSection === 'cover' && (
              <CoverSection
                cover={state.cover}
                labels={labels}
                onUpdate={handleUpdateCover}
                onPrintCover={() => triggerPrint({ mode: 'section', sectionId: 'cover' })}
                onImageError={() => showToast(labels.imageErrorToast, 'error')}
              />
            )}

            {activeSection === 'about' && (
              <AboutAppView
                labels={labels}
                onExport={handleExportData}
                onTriggerImport={() => importInputRef.current?.click()}
              />
            )}

            {activeSectionDef && activeSectionDef.id !== 'cover' && activeSectionDef.id !== 'about' && (
              <SectionCrudView
                key={activeSectionDef.id}
                section={activeSectionDef}
                entries={state.sections[activeSectionDef.id as ListSectionId] || []}
                labels={labels}
                profile={state.profile}
                visionCore={state.visionCore}
                onUpdateProfile={handleUpdateProfile}
                onUpdateVisionCore={handleUpdateVisionCore}
                onAddNew={() =>
                  setItemModalState({
                    open: true,
                    sectionId: activeSectionDef.id as ListSectionId,
                    entry: null,
                  })
                }
                onEdit={(entry) =>
                  setItemModalState({
                    open: true,
                    sectionId: activeSectionDef.id as ListSectionId,
                    entry,
                  })
                }
                onDeleteRequest={(entry) =>
                  setDeleteTarget({
                    sectionId: activeSectionDef.id as ListSectionId,
                    entry,
                  })
                }
                onPrintSection={() =>
                  triggerPrint({ mode: 'section', sectionId: activeSectionDef.id })
                }
                onPreviewImage={(src, title) => setLightbox({ src, title })}
              />
            )}
          </main>

          {/* Persistent Fixed Footer at bottom of every page */}
          <div className="sticky bottom-0 z-20">
            <DeveloperFooter compact />
          </div>
        </div>
      </div>

      {/* Dedicated Print-Only Portfolio Layout */}
      <PrintPortfolio
        state={state}
        labels={labels}
        sections={sections}
        config={printConfig}
      />

      {/* Modals */}
      <QuickAddModal
        open={quickAddOpen}
        sections={sections}
        labels={labels}
        onClose={() => setQuickAddOpen(false)}
        onSelectSection={(secId) => {
          setQuickAddOpen(false);
          setActiveSection(secId);
          setItemModalState({ open: true, sectionId: secId, entry: null });
        }}
      />

      <ItemModal
        open={itemModalState.open}
        section={modalSectionDef}
        initialEntry={itemModalState.entry}
        labels={labels}
        onSave={handleSaveEntry}
        onClose={() => setItemModalState((p) => ({ ...p, open: false, entry: null }))}
        onImageError={() => showToast(labels.imageErrorToast, 'error')}
      />

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title={labels.confirmDeleteTitle}
        body={
          deleteTarget
            ? `${labels.confirmDeleteBody} (${deleteTarget.entry.title})`
            : labels.confirmDeleteBody
        }
        confirmLabel={labels.confirmDeleteButton}
        cancelLabel={labels.cancel}
        destructive
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <ConfirmModal
        open={Boolean(pendingImportState)}
        title={labels.confirmImportTitle}
        body={labels.confirmImportBody}
        confirmLabel={labels.confirmImportButton}
        cancelLabel={labels.cancel}
        destructive={false}
        onConfirm={handleConfirmImport}
        onCancel={() => setPendingImportState(null)}
      />

      <LightboxModal
        src={lightbox?.src || null}
        title={lightbox?.title || ''}
        onClose={() => setLightbox(null)}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
