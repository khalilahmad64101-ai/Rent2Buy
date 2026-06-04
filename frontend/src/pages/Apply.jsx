import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/Button';
import { Loader } from '../components/ui/Loader';
import { ShieldCheck, UploadCloud, CheckCircle2, AlertTriangle, HelpCircle, FileText, ChevronRight } from 'lucide-react';

export function Apply() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, syncDriverData } = useAuth();

  const [carsList, setCarsList] = useState([]);
  const [carsLoading, setCarsLoading] = useState(true);

  // Form parameters
  const [selectedCarId, setSelectedCarId] = useState(searchParams.get('carId') || '');
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [emailAddress, setEmailAddress] = useState(user?.email || '');
  const [employment, setEmployment] = useState('Full Time Employee');
  const [weeklyIncome, setWeeklyIncome] = useState('');
  const [termMonths, setTermMonths] = useState('12');

  // Attachment files
  const [licenseFront, setLicenseFront] = useState(null);
  const [licenseBack, setLicenseBack] = useState(null);
  const [proofAddress, setProofAddress] = useState(null);

  // Uploader URL stores
  const [uploadUrls, setUploadUrls] = useState({
    licenseFront: '',
    licenseBack: '',
    proofOfAddress: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const [appError, setAppError] = useState(null);

  // Fetch cars catalog for selection list
  useEffect(() => {
    api.cars.list()
      .then((data) => {
        setCarsList(data);
        if (!selectedCarId && data.length > 0) {
          setSelectedCarId(data[0].id);
        }
      })
      .catch((err) => console.error('Error fetching selection catalog:', err))
      .finally(() => setCarsLoading(false));
  }, [selectedCarId]);

  // Sync session details if changed
  useEffect(() => {
    if (user) {
      if (!fullName) setFullName(user.fullName || '');
      if (!emailAddress) setEmailAddress(user.email || '');
      if (!phone) setPhone(user.phone || '');
    }
  }, [user]);

  // Handle files upload
  const handleUploadDocs = async () => {
    setUploadError(null);
    if (!licenseFront || !licenseBack || !proofAddress) {
      throw new Error('Please select all required credit/underwriting files first.');
    }

    try {
      const resp = await api.upload.documents(licenseFront, licenseBack, proofAddress);
      const files = resp.files || resp;
      if (files && (files.licenseFront || files.proofOfAddress)) {
        setUploadUrls({
          licenseFront: files.licenseFront || '',
          licenseBack: files.licenseBack || '',
          proofOfAddress: files.proofOfAddress || '',
        });
        return files;
      }
      throw new Error('Filer was unable to process upload packages.');
    } catch (err) {
      setUploadError(err.message);
      throw err;
    }
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    setAppError(null);

    if (!selectedCarId) {
      setAppError('Please select a driver vehicle choice from the stock dropdown list.');
      return;
    }

    if (!fullName || !phone || !emailAddress || !weeklyIncome) {
      setAppError('Please complete all personal and income details.');
      return;
    }

    setSubmitting(true);

    try {
      // 1. Process document upload requests first
      const filesUploaded = await handleUploadDocs();

      // 2. Build final underwriting payload
      const payload = {
        carId: selectedCarId,
        email: emailAddress,
        profile: {
          fullName,
          phone,
        },
        applyDetails: {
          employment,
          weeklyIncome: Number(weeklyIncome),
          durationMonths: Number(termMonths),
          drivingLicence: filesUploaded.licenseFront || '',
          addressProof: filesUploaded.proofOfAddress || '',
          selfieWithId: filesUploaded.licenseBack || '',
        },
      };

      // 3. Dispatch to Underwriting Application Server
      await api.applications.create(payload);

      // 4. Force state alignment refresh and redirect
      if (syncDriverData) {
        await syncDriverData(emailAddress);
      }
      navigate('/dashboard?applied=success');
    } catch (err) {
      setAppError(err.message || 'Application routing error occurred.');
    } finally {
      setSubmitting(false);
    }
  };

  if (carsLoading) {
    return <Loader label="Retrieving current stock models..." />;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8" id="underwrite-application-view">
      {/* Header Panel */}
      <div className="text-center space-y-2">
        <h1 className="font-sans font-bold text-3xl text-gray-950 tracking-tight">Lease Registration Underwriting</h1>
        <p className="text-sm text-gray-500 max-w-xl mx-auto">
          Start your secure Rent-to-Buy soft search profile. Upload your driving credentials below.
        </p>
      </div>

      {!user && (
        <div className="bg-amber-50 rounded-xl p-5 border border-amber-100 flex items-start space-x-3 text-xs text-amber-850" id="login-warn-banner">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong className="block text-amber-900 font-sans font-semibold">Authentication Account Advised</strong>
            <span>
              We highly recommend creating a secure driver account first. This lets you save your folder progress, log in to check soft checks results, and pay weekly lease dues online.
            </span>
            <div className="pt-2">
              <Link to="/login?redirect=apply" className="font-bold underline text-amber-950 hover:text-amber-900">
                Log In or Register to Continue →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Form container */}
      <form onSubmit={handleApplySubmit} className="bg-white rounded-2xl border border-gray-150 p-6 sm:p-8 shadow-sm space-y-6">
        
        {/* Error flags */}
        {(appError || uploadError) && (
          <div className="bg-red-50 text-red-700 text-xs p-4 rounded-xl border border-red-100 font-medium space-y-1" id="form-error-panel">
            <h4 className="font-sans font-bold">Submission Blocks Identified:</h4>
            <p>{appError || uploadError}</p>
          </div>
        )}

        {/* Section 1: Fleet Choice */}
        <div className="space-y-3">
          <h3 className="font-sans font-bold text-base text-gray-950 flex items-center">
            <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 inline-flex items-center justify-center text-xs font-bold mr-2">1</span>
            Vehicle Selection
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-400 font-sans mb-1 font-semibold">Available Fleet Stock</label>
              <select
                value={selectedCarId}
                onChange={(e) => setSelectedCarId(e.target.value)}
                className="w-full text-sm py-2 px-3 border border-gray-250 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-gray-800"
              >
                {carsList.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} - {c.model} (from £{c.weeklyRate || c.price || 50}/wk)
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-400 font-sans mb-1 font-semibold">Lease Target Duration</label>
              <select
                value={termMonths}
                onChange={(e) => setTermMonths(e.target.value)}
                className="w-full text-sm py-2 px-3 border border-gray-250 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-gray-800"
              >
                <option value="12">12 Months Leased Ownership</option>
                <option value="18">18 Months Leased Ownership</option>
                <option value="24">24 Months Leased Ownership</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 2: Driver Info */}
        <div className="space-y-3 pt-4 border-t border-gray-100">
          <h3 className="font-sans font-bold text-base text-gray-950 flex items-center">
            <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 inline-flex items-center justify-center text-xs font-bold mr-2">2</span>
            Driver Personal & Finance Profile
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-gray-400 font-sans mb-1 font-semibold">Full Legal Name</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full text-xs py-2 px-3 border border-gray-250 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 font-sans mb-1 font-semibold">Mobile Phone (UK)</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 07700 900222"
                className="w-full text-xs py-2 px-3 border border-gray-250 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 font-sans mb-1 font-semibold">Email Address</label>
              <input
                type="email"
                required
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
                placeholder="jane@example.com"
                className="w-full text-xs py-2 px-3 border border-gray-250 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs text-gray-400 font-sans mb-1 font-semibold">Employment Category Status</label>
              <select
                value={employment}
                onChange={(e) => setEmployment(e.target.value)}
                className="w-full text-xs py-2 px-3 border border-gray-250 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium text-gray-800"
              >
                <option value="Full Time Employee">Full Time Contracted Employee</option>
                <option value="Self Employed PCO Operator">Self Employed Operator / PCO Driver</option>
                <option value="Self Employed Professional">Independent Professional</option>
                <option value="Company Director">Director / Small Business Lead</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-400 font-sans mb-1 font-semibold">Consistent Weekly Income (£)</label>
              <input
                type="number"
                required
                min="100"
                value={weeklyIncome}
                onChange={(e) => setWeeklyIncome(e.target.value)}
                placeholder="e.g. 450"
                className="w-full text-xs py-2 px-3 border border-gray-250 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Document Uploaders */}
        <div className="space-y-3 pt-4 border-t border-gray-100">
          <h3 className="font-sans font-bold text-base text-gray-950 flex items-center">
            <span className="w-6 h-6 rounded-full bg-indigo-50 text-indigo-600 inline-flex items-center justify-center text-xs font-bold mr-2">3</span>
            Underwriting Document Uploads
          </h3>
          <p className="text-[11px] text-gray-500 pb-2">
            Provide clear photograph files (.png, .jpg or .pdf). Underwriting criteria requires high eligibility clarity!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Front License */}
            <div className="bg-gray-50 border border-dashed border-gray-250 rounded-xl p-4 flex flex-col items-center justify-center text-center space-y-2 relative">
              <UploadCloud className="w-6 h-6 text-gray-400" />
              <span className="text-xs font-semibold text-gray-800 block">Driving Licence Front</span>
              <p className="text-[10px] text-gray-400 leading-none">Photo, name, and license classes visible</p>
              <input
                type="file"
                accept="image/*,application/pdf"
                required
                onChange={(e) => setLicenseFront(e.target.files[0])}
                className="text-[10px] text-gray-600 w-full mt-2"
              />
              {licenseFront && (
                <div className="absolute top-2 right-2 bg-emerald-500 rounded-full p-0.5 text-white">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
              )}
            </div>

            {/* Back License */}
            <div className="bg-gray-50 border border-dashed border-gray-250 rounded-xl p-4 flex flex-col items-center justify-center text-center space-y-2 relative">
              <UploadCloud className="w-6 h-6 text-gray-400" />
              <span className="text-xs font-semibold text-gray-800 block">Driving Licence Back</span>
              <p className="text-[10px] text-gray-400 leading-none">Review category codes and expiry status</p>
              <input
                type="file"
                accept="image/*,application/pdf"
                required
                onChange={(e) => setLicenseBack(e.target.files[0])}
                className="text-[10px] text-gray-600 w-full mt-2"
              />
              {licenseBack && (
                <div className="absolute top-2 right-2 bg-emerald-500 rounded-full p-0.5 text-white">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
              )}
            </div>

            {/* Address Proof */}
            <div className="bg-gray-50 border border-dashed border-gray-250 rounded-xl p-4 flex flex-col items-center justify-center text-center space-y-2 relative">
              <UploadCloud className="w-6 h-6 text-gray-400" />
              <span className="text-xs font-semibold text-gray-800 block">Address Proof (Utility / Bank Statement)</span>
              <p className="text-[10px] text-gray-400 leading-none">Dated within recent 90 days matching name</p>
              <input
                type="file"
                accept="image/*,application/pdf"
                required
                onChange={(e) => setProofAddress(e.target.files[0])}
                className="text-[10px] text-gray-600 w-full mt-2"
              />
              {proofAddress && (
                <div className="absolute top-2 right-2 bg-emerald-500 rounded-full p-0.5 text-white">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Button Dispatches */}
        <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-2 text-xs text-gray-400">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            <span>Files are encrypted and processed in conformance with GDPR guidelines.</span>
          </div>
          <div>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={submitting}
              className="w-full sm:w-auto font-bold px-8 shadow"
            >
              {submitting ? 'Encrypting & Uploading Form...' : 'Dispatch Underwriting Folder'}
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>

      </form>
    </div>
  );
}
