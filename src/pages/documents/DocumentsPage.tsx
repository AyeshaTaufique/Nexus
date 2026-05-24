import React, { useState } from 'react';
import { useNexus } from '../../context/NexusContext';
import { useAuth } from '../../context/AuthContext';
import { 
  FileText, 
  Shield, 
  Upload, 
  Lock, 
  Download, 
  X, 
  CheckCircle2, 
  AlertCircle, 
  Eye, 
  PenTool, 
  FolderLock, 
  FileCheck 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';

export const DocumentsPage = () => {
  const { user } = useAuth();
  const { documents, uploadDocument, signDocument, updateDocumentStatus } = useNexus();

  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  
  // Signature Inputs
  const [typedSignature, setTypedSignature] = useState('');
  const [showUploadForm, setShowUploadForm] = useState(false);

  // Upload inputs
  const [uploadName, setUploadName] = useState('');
  const [uploadType, setUploadType] = useState<'PDF' | 'DOCX' | 'XLSX' | 'ZIP'>('PDF');
  const [uploadContent, setUploadContent] = useState('');

  const activeDoc = documents.find((doc) => doc.id === selectedDocId);

  // Handle uploading simulation
  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadName) {
      toast.error('Please specify file name!');
      return;
    }
    
    const formattedName = uploadName.endsWith(`.${uploadType.toLowerCase()}`) 
      ? uploadName 
      : `${uploadName}.${uploadType.toLowerCase()}`;

    uploadDocument(
      formattedName,
      uploadType,
      '1.4 MB',
      uploadContent || `Draft agreements concerning ${formattedName}. Uploaded by ${user?.name || 'Authorized Member'}.`
    );

    // Reset Form
    setUploadName('');
    setUploadContent('');
    setShowUploadForm(false);
  };

  // Perform e-signing
  const handleSignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedSignature.trim()) {
      toast.error('Signature text cannot be empty!');
      return;
    }
    if (selectedDocId) {
      signDocument(selectedDocId, typedSignature);
      setTypedSignature('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Document Chamber</h1>
          <p className="text-gray-500 text-sm">Review, sign, and securely transfer corporate legal agreements</p>
        </div>
        <button 
          onClick={() => setShowUploadForm(true)}
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold transition-all shadow-md shadow-blue-100 cursor-pointer text-xs uppercase tracking-wider"
        >
          <Upload className="w-4 h-4" />
          <span>Upload Agreement</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Storage stats panel */}
        <div className="space-y-6 lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <h2 className="text-base font-bold text-gray-900 uppercase tracking-widest text-slate-400">Chamber Storage</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-gray-500">Encrypted Quota used</span>
                <span className="text-xs font-bold text-gray-900">4.8 GB / 10 GB</span>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600" style={{ width: '48%' }}></div>
              </div>
              <p className="text-[10px] text-gray-400 font-semibold leading-relaxed">Secure data centers are isolated with offline HSM cold modules.</p>
            </div>

            <div className="pt-6 border-t border-gray-50 space-y-4">
              <h3 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Document Status Mix</h3>
              <div className="space-y-3">
                {[
                  { label: 'Draft Contracts', count: documents.filter(d=>d.status==='Draft').length, color: 'bg-amber-500' },
                  { label: 'Under Review', count: documents.filter(d=>d.status==='In Review').length, color: 'bg-blue-500' },
                  { label: 'Digitally Executed', count: documents.filter(d=>d.status==='Signed').length, color: 'bg-emerald-500' },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <div className={`w-2 h-2 rounded-full ${stat.color}`} />
                       <span className="text-xs text-gray-600 font-bold">{stat.label}</span>
                    </div>
                    <span className="text-xs font-bold text-gray-950 bg-gray-50 px-2 py-0.5 rounded border border-gray-100 font-mono">{stat.count} items</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white overflow-hidden relative shadow-lg shadow-blue-100">
            <div className="relative z-10 space-y-4">
              <Shield className="w-8 h-8 opacity-80" />
              <div>
                <h3 className="font-bold text-base text-blue-50">Authorized Secure Sign</h3>
                <p className="text-xs text-blue-100/80 mt-1 font-medium italic leading-relaxed">Ensure legally compliant capital investments with digitally sealed e-signatures.</p>
              </div>
            </div>
            <Lock className="absolute -bottom-4 -right-4 w-24 h-24 text-white/5 rotate-12" />
          </div>
        </div>

        {/* Documents list panel */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-55 flex items-center justify-between bg-gray-50/50">
              <h2 className="text-base font-bold text-gray-900 uppercase tracking-widest text-slate-400">All Chamber Artifacts</h2>
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100/50">{documents.length} Total Contracts</span>
            </div>

            <div className="p-4 space-y-3">
              {documents.map((doc) => (
                <div 
                  key={doc.id} 
                  onClick={() => setSelectedDocId(doc.id)}
                  className={`flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl border transition-all cursor-pointer hover:shadow-md ${
                    selectedDocId === doc.id 
                      ? 'border-blue-600 bg-blue-50/10 shadow-sm' 
                      : 'border-gray-50 bg-white hover:border-gray-200'
                  }`}
                >
                  <div className="flex items-start gap-3 w-full min-w-0">
                    <div className={`p-3 rounded-xl flex-shrink-0 ${
                      doc.status === 'Signed' ? 'bg-emerald-50 text-emerald-600' :
                      doc.status === 'In Review' ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      <FileText className="w-5 h-5" />
                    </div>
                    
                    <div className="min-w-0 leading-tight">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <p className="font-bold text-gray-900 text-sm truncate">{doc.name}</p>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider border ${
                          doc.status === 'Signed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100/40' :
                          doc.status === 'In Review' ? 'bg-blue-50 text-blue-700 border-blue-100/40' : 'bg-amber-50 text-amber-700 border-amber-100/40'
                        }`}>
                          {doc.status}
                        </span>
                      </div>
                      <p className="text-[10px] text-gray-400 font-semibold">{doc.type} • {doc.size} • Uploaded {doc.uploadDate} • Owner: {doc.owner}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end md:self-center">
                    <button className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 border border-gray-100 rounded-lg text-xs font-bold text-gray-500 flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" /> Preview
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Upload modal form */}
      <AnimatePresence>
        {showUploadForm && (
          <div className="fixed inset-0 bg-gray-950/20 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl p-6 shadow-2xl max-w-lg w-full border border-gray-100 relative"
            >
              <button 
                onClick={() => setShowUploadForm(false)}
                className="absolute top-4 right-4 p-1 rounded-lg hover:bg-gray-50 text-gray-400"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-lg font-bold text-gray-900 mb-4">Upload Corporate Agreement Form</h3>
              
              <form onSubmit={handleUploadSubmit} className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2 space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Document Identifier Name</label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g. Series_A_Pre_Money_Valuation"
                      value={uploadName}
                      onChange={(e) => setUploadName(e.target.value)}
                      className="w-full px-3.5 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 text-sm font-medium"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Extension</label>
                    <select
                      value={uploadType}
                      onChange={(e: any) => setUploadType(e.target.value)}
                      className="w-full px-3.5 py-2 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 text-sm font-bold"
                    >
                      <option value="PDF">PDF File</option>
                      <option value="DOCX">Word DOCX</option>
                      <option value="XLSX">Excel XLSX</option>
                      <option value="ZIP">Archive ZIP</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Agreement Draft Content Terms</label>
                  <textarea 
                    rows={4}
                    placeholder="Input exact legal covenants or details under discussion..."
                    value={uploadContent}
                    onChange={(e) => setUploadContent(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-100 rounded-xl outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 text-xs font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 text-white hover:bg-blue-700 rounded-xl font-bold flex items-center justify-center gap-2 text-xs uppercase tracking-wider shadow-md shadow-blue-100 cursor-pointer"
                >
                  <Upload className="w-4 h-4" /> Deposit in Archive
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Detailed Document Action Desk Modal */}
      <AnimatePresence>
        {selectedDocId && activeDoc && (
          <div className="fixed inset-0 bg-gray-950/30 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl overflow-hidden max-w-2xl w-full border border-gray-100 relative flex flex-col h-[600px] shadow-2xl"
            >
              {/* Top Banner Headers */}
              <div className="p-5 border-b border-gray-150 flex items-center justify-between bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">{activeDoc.name}</h3>
                    <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider pt-0.5">SHA-256 SECURED ARCHIVE SEAL</p>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    setSelectedDocId(null);
                    setTypedSignature('');
                  }}
                  className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Center Context */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
                <div className="grid grid-cols-2 gap-4 text-xs font-semibold bg-white p-4 rounded-xl border border-gray-100">
                  <div className="space-y-1">
                    <p className="text-[9px] text-gray-400 uppercase tracking-widest leading-none">Status</p>
                    <p className="text-gray-800 text-sm font-bold flex items-center gap-1">
                      <span className={`w-2 h-2 rounded-full ${
                        activeDoc.status === 'Signed' ? 'bg-emerald-500' :
                        activeDoc.status === 'In Review' ? 'bg-blue-500' : 'bg-amber-500'
                      }`} />
                      {activeDoc.status}
                    </p>
                  </div>
                  <div className="space-y-10 border-l border-gray-50 pl-4 col-span-1">
                    <p className="text-[9px] text-gray-400 uppercase tracking-widest leading-none">Size & Type</p>
                    <p className="text-gray-800 font-bold">{activeDoc.type} • {activeDoc.size}</p>
                  </div>
                  <div className="space-y-1 col-span-1 border-t border-gray-50 pt-2.5">
                    <p className="text-[9px] text-gray-400 uppercase tracking-widest leading-none font-sans">Corporate Owner</p>
                    <p className="text-gray-800 font-bold">{activeDoc.owner}</p>
                  </div>
                  <div className="space-y-1 border-l border-gray-50 border-t border-gray-50 pl-4 pt-2.5">
                    <p className="text-[9px] text-gray-400 uppercase tracking-widest leading-none">Deposited On</p>
                    <p className="text-gray-800 font-bold">{activeDoc.uploadDate}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Covenant Draft Viewer</h4>
                  <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-xs font-mono text-xs text-gray-600 leading-relaxed whitespace-pre-wrap max-h-52 overflow-y-auto">
                    {activeDoc.content}
                  </div>
                </div>

                {/* Signature Display or Pad */}
                {activeDoc.status === 'Signed' ? (
                  <div className="bg-emerald-50/20 border border-emerald-100/50 p-5 rounded-2xl flex items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <FileCheck className="w-10 h-10 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <div className="leading-tight">
                        <h4 className="text-xs font-bold text-emerald-900 uppercase tracking-widest">DIGITAL SEAL EMBEDDED</h4>
                        <p className="text-[10px] text-emerald-600 font-semibold leading-relaxed mt-1">
                          E-Signature registered for user. This contract is executed and legally ratified.
                        </p>
                        <p className="text-xs font-serif italic text-gray-800 font-black pt-2 bg-white px-2.5 py-1 rounded inline-block mt-1 tracking-widest border border-emerald-100">
                          🖊️ Signed: {activeDoc.signature}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-amber-50/10 border border-amber-100/30 p-5 rounded-2xl space-y-4">
                    <div className="flex items-start gap-2.5">
                      <PenTool className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5 animate-pulse" />
                      <div className="leading-tight">
                        <h4 className="text-xs font-black text-amber-900 uppercase tracking-wider">Execute Digital E-Signature</h4>
                        <p className="text-[10px] text-amber-600/90 font-semibold leading-relaxed mt-1">
                          By signing, you confirm that you reviewed the provisions and terms outlined inside the covenant draft viewer.
                        </p>
                      </div>
                    </div>

                    <form onSubmit={handleSignSubmit} className="flex gap-2">
                      <input 
                        type="text"
                        required
                        placeholder="Type full legal name as authorized signature"
                        value={typedSignature}
                        onChange={(e) => setTypedSignature(e.target.value)}
                        className="flex-1 px-3.5 py-2.5 bg-white border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-amber-500 font-bold text-sm tracking-wide"
                      />
                      <button 
                        type="submit"
                        className="px-6 py-2.5 bg-amber-600 text-white rounded-xl font-bold flex items-center justify-center gap-1.5 hover:bg-amber-700 transition-colors shadow-md shadow-amber-100 text-xs uppercase tracking-wider cursor-pointer"
                      >
                        Sign Term Sheet
                      </button>
                    </form>
                  </div>
                )}
              </div>

              {/* Bottom control anchors */}
              <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-end gap-2 text-xs">
                {activeDoc.status === 'In Review' && (
                  <button 
                    onClick={() => updateDocumentStatus(activeDoc.id, 'Draft')}
                    className="px-4 py-2 bg-white hover:bg-gray-100 border border-gray-100 font-bold text-gray-600 rounded-xl transition-all cursor-pointer"
                  >
                    Demote to Draft Status
                  </button>
                )}
                {activeDoc.status === 'Draft' && (
                  <button 
                    onClick={() => updateDocumentStatus(activeDoc.id, 'In Review')}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 font-bold text-white rounded-xl transition-all cursor-pointer"
                  >
                    Promote to Under Review
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
