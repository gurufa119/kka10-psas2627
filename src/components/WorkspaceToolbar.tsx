import {
  Accessibility,
  Check,
  Download,
  Maximize2,
  Minimize2,
  Moon,
  RotateCcw,
  Share,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { AccessibilitySettings } from '../hooks/useAccessibility';
import { ThemeMode } from '../hooks/useTheme';

interface WorkspaceToolbarProps {
  studentName: string;
  studentClass: 'X-3' | 'X-4';
  onUpdateIdentity: (name: string, kelas: 'X-3' | 'X-4') => void;
  learningPercent: number;
  xp: number;
  theme: ThemeMode;
  onToggleTheme: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  fullscreenError: string | null;
  onClearFullscreenError: () => void;
  a11ySettings: AccessibilitySettings;
  onUpdateA11y: (next: AccessibilitySettings) => void;
  onResetA11y: () => void;
  canInstallPWA: boolean;
  isPWAInstalled: boolean;
  isIOS: boolean;
  onInstallPWA: () => Promise<boolean>;
}

export function WorkspaceToolbar({
  studentName,
  studentClass,
  onUpdateIdentity,
  learningPercent,
  xp,
  theme,
  onToggleTheme,
  isFullscreen,
  onToggleFullscreen,
  fullscreenError,
  onClearFullscreenError,
  a11ySettings,
  onUpdateA11y,
  onResetA11y,
  canInstallPWA,
  isPWAInstalled,
  isIOS,
  onInstallPWA,
}: WorkspaceToolbarProps) {
  const [editingIdentity, setEditingIdentity] = useState(false);
  const [draftName, setDraftName] = useState(studentName);
  const [draftClass, setDraftClass] = useState<'X-3' | 'X-4'>(studentClass);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    setDraftName(studentName);
    setDraftClass(studentClass);
  }, [studentName, studentClass]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setA11yOpen(false);
        setShowIOSGuide(false);
        setEditingIdentity(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSaveIdentity = () => {
    onUpdateIdentity(draftName.trim() || 'Murid Kelas X', draftClass);
    setEditingIdentity(false);
  };

  return (
    <div className="border-b border-slate-200 bg-slate-50/90 dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        {/* Student Identity & Progress */}
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
          {editingIdentity ? (
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                aria-label="Nama murid"
                placeholder="Nama lengkap"
                className="w-36 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
              <select
                value={draftClass}
                onChange={(e) => setDraftClass(e.target.value as 'X-3' | 'X-4')}
                aria-label="Pilih kelas"
                className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <option value="X-3">X-3</option>
                <option value="X-4">X-4</option>
              </select>
              <button
                type="button"
                onClick={handleSaveIdentity}
                className="inline-flex items-center gap-1 rounded-md bg-sky-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
              >
                <Check className="h-3.5 w-3.5" />
                Simpan
              </button>
              <button
                type="button"
                onClick={() => setEditingIdentity(false)}
                className="rounded-md px-2 py-1 text-xs text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Batal
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setEditingIdentity(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-sky-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-600"
              title="Ubah nama dan kelas lokal"
            >
              <User className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              <span className="font-semibold">{studentName}</span>
              <span className="text-slate-400 dark:text-slate-500">·</span>
              <span>Kelas {studentClass}</span>
            </button>
          )}

          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span>Progres Belajar:</span>
            <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
              {learningPercent}%
            </span>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <span>XP:</span>
            <span className="font-semibold text-amber-700 tabular-nums dark:text-amber-400">
              {xp}
            </span>
          </div>
        </div>

        {/* Utility Controls: Theme, Fullscreen, Accessibility, PWA Install */}
        <div className="relative flex flex-wrap items-center gap-1.5">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                <span>Terang</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-slate-600" />
                <span>Gelap</span>
              </>
            )}
          </button>

          {/* Fullscreen Toggle */}
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar layar penuh' : 'Mode layar penuh'}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Keluar Penuh</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Layar Penuh</span>
              </>
            )}
          </button>

          {/* Accessibility Popover Trigger */}
          <button
            type="button"
            onClick={() => setA11yOpen((prev) => !prev)}
            aria-expanded={a11yOpen}
            aria-label="Pengaturan aksesibilitas"
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              a11yOpen ||
              a11ySettings.fontSize === 'large' ||
              a11ySettings.dyslexiaSpacing ||
              a11ySettings.highContrast
                ? 'border-sky-500 bg-sky-50 text-sky-700 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Accessibility className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Aksesibilitas</span>
          </button>

          {/* PWA Install Trigger */}
          {!isPWAInstalled && (canInstallPWA || isIOS) && (
            <button
              type="button"
              onClick={() => {
                if (canInstallPWA) {
                  void onInstallPWA();
                } else if (isIOS) {
                  setShowIOSGuide(true);
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 dark:hover:bg-emerald-900/60"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Pasang Aplikasi</span>
            </button>
          )}

          {/* Accessibility Popover */}
          {a11yOpen && (
            <div
              role="dialog"
              aria-label="Pengaturan Aksesibilitas"
              className="absolute top-10 right-0 z-50 w-72 rounded-xl border border-slate-200 bg-white p-4 shadow-xl dark:border-slate-700 dark:bg-slate-900"
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                  Aksesibilitas Tampilan
                </h3>
                <button
                  type="button"
                  onClick={() => setA11yOpen(false)}
                  className="rounded-md p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-700 dark:text-slate-300">Ukuran Teks</span>
                  <div className="flex rounded-md border border-slate-200 dark:border-slate-700">
                    <button
                      type="button"
                      onClick={() => onUpdateA11y({ ...a11ySettings, fontSize: 'normal' })}
                      className={`px-2.5 py-1 font-medium ${
                        a11ySettings.fontSize === 'normal'
                          ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      Normal
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateA11y({ ...a11ySettings, fontSize: 'large' })}
                      className={`px-2.5 py-1 font-medium ${
                        a11ySettings.fontSize === 'large'
                          ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      Besar
                    </button>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center justify-between gap-2">
                  <span className="text-slate-700 dark:text-slate-300">
                    Spasi Ramah Disleksia
                  </span>
                  <input
                    type="checkbox"
                    checked={a11ySettings.dyslexiaSpacing}
                    onChange={(e) =>
                      onUpdateA11y({ ...a11ySettings, dyslexiaSpacing: e.target.checked })
                    }
                    className="h-4 w-4 accent-sky-600"
                  />
                </label>

                <label className="flex cursor-pointer items-center justify-between gap-2">
                  <span className="text-slate-700 dark:text-slate-300">Kontras Tinggi</span>
                  <input
                    type="checkbox"
                    checked={a11ySettings.highContrast}
                    onChange={(e) =>
                      onUpdateA11y({ ...a11ySettings, highContrast: e.target.checked })
                    }
                    className="h-4 w-4 accent-sky-600"
                  />
                </label>

                <button
                  type="button"
                  onClick={onResetA11y}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Aksesibilitas
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Fallback Notice */}
      {fullscreenError && (
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 border-t border-amber-200 bg-amber-50 px-4 py-1.5 text-xs text-amber-900 sm:px-6 lg:px-8 dark:border-amber-900/60 dark:bg-amber-950/50 dark:text-amber-200">
          <span>{fullscreenError}</span>
          <button
            type="button"
            onClick={onClearFullscreenError}
            className="font-semibold underline"
          >
            Tutup
          </button>
        </div>
      )}

      {/* iOS PWA Install Modal */}
      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Pasang di Perangkat iOS / Safari
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="rounded-md p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ol className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <span className="font-semibold text-sky-700 dark:text-sky-400">1.</span>
                <span>
                  Ketuk ikon <Share className="inline h-4 w-4 text-sky-600" /> <strong>Bagikan</strong> di bilah Safari.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-semibold text-sky-700 dark:text-sky-400">2.</span>
                <span>
                  Pilih <strong>Tambahkan ke Layar Utama (Add to Home Screen)</strong>.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-semibold text-sky-700 dark:text-sky-400">3.</span>
                <span>
                  Ketuk <strong>Tambah</strong> untuk mengakses modul secara offline kapan saja.
                </span>
              </li>
            </ol>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
