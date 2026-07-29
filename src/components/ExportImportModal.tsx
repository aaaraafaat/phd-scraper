import React, { useState } from 'react';
import { X, Download, Upload, CheckCircle2, FileSpreadsheet, Star } from 'lucide-react';
import * as XLSX from 'xlsx';
import { PhDPosition, CandidateProfile } from '../types';

interface ExportImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  positions: PhDPosition[];
  candidateProfile: CandidateProfile | null;
  onImportData: (positions: PhDPosition[], candidateProfile: CandidateProfile | null) => void;
}

export const ExportImportModal: React.FC<ExportImportModalProps> = ({
  isOpen,
  onClose,
  positions,
  candidateProfile,
  onImportData,
}) => {
  const [importJsonText, setImportJsonText] = useState('');
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const starredPositions = positions.filter((p) => p.isShortlisted || p.genre === 'watchlist');

  // Excel Export Handler (.xlsx)
  const handleExportExcel = (starredOnly: boolean) => {
    const targetList = starredOnly && starredPositions.length > 0 ? starredPositions : positions;

    const rows = targetList.map((p, idx) => ({
      '#': idx + 1,
      'Shortlisted ⭐': p.isShortlisted ? 'Starred ⭐' : 'No',
      'PhD Title': p.title,
      'University / Institute': p.university,
      'Country': p.country,
      'City': p.city,
      'Department': p.department,
      'Subject Field': p.subjectField,
      'Sub Field': p.subField || 'N/A',
      'Funding Status': p.fundingStatus,
      'Funding Details': p.fundingDetails || 'N/A',
      'Duration': p.duration,
      'Professor Name': p.professor.name,
      'Professor Email': p.professor.email,
      'Google Scholar': p.professor.googleScholarUrl || 'N/A',
      'Lab Website': p.professor.labWebsite || 'N/A',
      'Application Deadline': p.procedure.deadline,
      'Application Portal': p.procedure.portalUrl,
      'Status': p.status,
      'User Notes': p.userNotes || 'N/A',
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Starred PhD Universities');

    // Auto-width columns
    const max_width = rows.reduce((acc, row) => {
      Object.keys(row).forEach((key, colIdx) => {
        const valueLength = String((row as any)[key]).length;
        acc[colIdx] = Math.max(acc[colIdx] || 10, valueLength, key.length);
      });
      return acc;
    }, [] as number[]);
    worksheet['!cols'] = max_width.map((w) => ({ wch: Math.min(w + 3, 50) }));

    const fileName = starredOnly
      ? `Starred_PhD_Universities_${new Date().toISOString().slice(0, 10)}.xlsx`
      : `All_PhD_Positions_${new Date().toISOString().slice(0, 10)}.xlsx`;

    XLSX.writeFile(workbook, fileName);
  };

  const handleExportJSON = () => {
    const exportData = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      positions,
      candidateProfile,
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `phd_tracker_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleImportJSON = () => {
    try {
      if (!importJsonText.trim()) return;
      const parsed = JSON.parse(importJsonText);
      if (!parsed.positions || !Array.isArray(parsed.positions)) {
        throw new Error('Invalid JSON format: missing "positions" array.');
      }

      onImportData(parsed.positions, parsed.candidateProfile || null);
      setImportStatus('success');
      setTimeout(() => {
        onClose();
        setImportStatus('idle');
        setImportJsonText('');
      }, 1200);
    } catch (err: any) {
      setImportStatus('error');
      setErrorMessage(err.message || 'Failed to parse JSON backup text.');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        setImportJsonText(text);
      } catch (err) {
        console.error(err);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
              <FileSpreadsheet className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-sm">Export Excel Spreadsheet & Backup</h2>
              <p className="text-[11px] text-slate-400">Export starred universities to Excel (.xlsx) or restore JSON backup</p>
            </div>
          </div>

          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 text-xs space-y-5 overflow-y-auto flex-1">
          
          {/* EXCEL EXPORT SECTION */}
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4 space-y-3">
            <div className="font-bold text-emerald-950 flex items-center justify-between">
              <span className="flex items-center space-x-1.5">
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
                <span>Export Starred Universities (Excel .xlsx)</span>
              </span>
              <span className="bg-emerald-200 text-emerald-900 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                .XLSX Format
              </span>
            </div>
            <p className="text-emerald-800 text-[11px] leading-relaxed">
              Generate a formatted Excel file containing all your starred universities, professor contact emails, portal links, and deadlines for offline review or sharing with advisors.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => handleExportExcel(true)}
                className="bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-2 px-3 rounded-lg shadow-xs transition flex items-center justify-center space-x-1.5 cursor-pointer text-xs"
              >
                <Star className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
                <span>Export Starred ({starredPositions.length})</span>
              </button>

              <button
                onClick={() => handleExportExcel(false)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold py-2 px-3 rounded-lg transition flex items-center justify-center space-x-1.5 cursor-pointer text-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export All ({positions.length})</span>
              </button>
            </div>
          </div>

          {/* JSON BACKUP EXPORT SECTION */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="font-bold text-slate-800 flex items-center space-x-1.5">
              <Download className="w-4 h-4 text-indigo-600" />
              <span>Full System JSON Backup</span>
            </div>
            <p className="text-slate-500 text-[11px] leading-relaxed">
              Download complete database backup including candidate profile, custom SOP drafts, and checklist history.
            </p>
            <button
              onClick={handleExportJSON}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 rounded-lg shadow-xs transition flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Full JSON Backup</span>
            </button>
          </div>

          {/* Import Section */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="font-bold text-slate-800 flex items-center space-x-1.5">
              <Upload className="w-4 h-4 text-indigo-600" />
              <span>Restore / Import JSON Data</span>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">
                Option A: Upload JSON File
              </label>
              <input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                className="block w-full text-xs text-slate-500 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">
                Option B: Paste Backup JSON Content
              </label>
              <textarea
                rows={4}
                value={importJsonText}
                onChange={(e) => setImportJsonText(e.target.value)}
                placeholder='Paste JSON data here (e.g., {"positions": [...], "candidateProfile": {...}})'
                className="w-full border border-slate-200 rounded-lg p-2.5 font-mono text-[10px] focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            {importStatus === 'error' && (
              <div className="text-rose-600 font-medium text-xs bg-rose-50 p-2 rounded-lg border border-rose-200">
                {errorMessage}
              </div>
            )}

            {importStatus === 'success' && (
              <div className="text-emerald-700 font-bold text-xs bg-emerald-50 p-2 rounded-lg border border-emerald-200 flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Data successfully restored! Reloading view...</span>
              </div>
            )}

            <button
              onClick={handleImportJSON}
              disabled={!importJsonText.trim()}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-2 rounded-lg shadow-xs transition flex items-center justify-center space-x-1.5 disabled:opacity-50 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Import & Restore Data</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

