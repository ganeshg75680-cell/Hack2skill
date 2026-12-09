import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  ImagePlus,
  Loader2,
  Lock,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import LocationPickerMap from '../maps/LocationPickerMap';
import {
  ALLOWED_IMAGE_TYPES,
  ITEM_CATEGORIES,
  MAX_IMAGE_SIZE_BYTES,
} from '../../utils/constants';
import { createItemReport } from '../../services/api';

export default function ItemReportForm({ reportType = 'lost' }) {
  const navigate = useNavigate();
  const isLost = reportType === 'lost';

  const [form, setForm] = useState({
    title: '',
    category: 'electronics',
    brand: '',
    color: '',
    eventDate: '',
    locationName: '',
    latitude: null,
    longitude: null,
    description: '',
    confidentialNotes: '',
    hiddenIdentifier: '',
  });
  const [images, setImages] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const updateField = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSelectLocation = useCallback((lat, lng) => {
    setForm((prev) => ({ ...prev, latitude: lat, longitude: lng }));
  }, []);

  const handleImageChange = (e) => {
    setError('');
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const validated = [];
    for (const file of files) {
      if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        setError('Only JPEG, PNG, and WEBP image files are permitted.');
        return;
      }
      if (file.size > MAX_IMAGE_SIZE_BYTES) {
        setError('Each uploaded photograph must be 5 MB or smaller.');
        return;
      }
      validated.push({
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    setImages((prev) => [...prev, ...validated].slice(0, 3));
    e.target.value = '';
  };

  const removeImage = (index) => {
    setImages((prev) => {
      const target = prev[index];
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, idx) => idx !== index);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (form.title.trim().length < 3) {
      setError('Item title must be at least 3 characters.');
      return;
    }
    if (form.description.trim().length < 10) {
      setError('Public description must be at least 10 characters.');
      return;
    }
    if (form.confidentialNotes.trim().length < 5) {
      setError('Please provide confidential verification clues (at least 5 characters).');
      return;
    }

    const payload = new FormData();
    payload.append('reportType', reportType);
    payload.append('title', form.title.trim());
    payload.append('category', form.category);
    payload.append('brand', form.brand.trim());
    payload.append('color', form.color.trim());
    payload.append('eventDate', form.eventDate);
    payload.append('locationName', form.locationName.trim());
    if (form.latitude !== null && form.longitude !== null) {
      payload.append('latitude', String(form.latitude));
      payload.append('longitude', String(form.longitude));
    }
    payload.append('description', form.description.trim());
    payload.append('confidentialNotes', form.confidentialNotes.trim());
    if (form.hiddenIdentifier.trim()) {
      payload.append(
        'hiddenIdentifiers',
        JSON.stringify({ uniqueIdentifier: form.hiddenIdentifier.trim() })
      );
    }
    images.forEach((img) => payload.append('images', img.file));

    setSubmitting(true);
    try {
      await createItemReport(payload);
      setSuccessMsg('Item report submitted successfully. Redirecting to My Reports...');
      setTimeout(() => navigate('/my-reports'), 900);
    } catch (err) {
      if (err.status === 404) {
        setError(
          'Item submission endpoint (/api/items) will become active in Phase 4: Backend APIs. Client-side validation & image checks passed.'
        );
      } else {
        setError(err.message || 'Failed to submit item report.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-xs sm:text-sm text-red-700">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {successMsg && (
        <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs sm:text-sm text-emerald-700">
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Section 1: Public Item Details */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-5">
        <div>
          <h2 className="text-base font-bold text-navy-900">
            {isLost ? 'Lost Item Public Information' : 'Found Item Public Information'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Avoid putting private serial numbers or secret marks here—keep those in the confidential verification section below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-navy-800 mb-1">Item Title *</label>
            <input
              type="text"
              required
              minLength={3}
              maxLength={160}
              value={form.title}
              onChange={updateField('title')}
              placeholder={isLost ? 'e.g. Black Sony WH-1000XM5 Headphones' : 'e.g. Found Silver MacBook Charger'}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy-800 mb-1">Category *</label>
            <select
              value={form.category}
              onChange={updateField('category')}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              {ITEM_CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy-800 mb-1">
              {isLost ? 'Date & Time Lost *' : 'Date & Time Found *'}
            </label>
            <input
              type="datetime-local"
              required
              value={form.eventDate}
              onChange={updateField('eventDate')}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy-800 mb-1">Brand / Make</label>
            <input
              type="text"
              value={form.brand}
              onChange={updateField('brand')}
              placeholder="e.g. Apple, Sony, Nike"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-navy-800 mb-1">Primary Color</label>
            <input
              type="text"
              value={form.color}
              onChange={updateField('color')}
              placeholder="e.g. Matte Black, Navy Blue"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-navy-800 mb-1">
              Public Description *
            </label>
            <textarea
              rows={3}
              required
              minLength={10}
              value={form.description}
              onChange={updateField('description')}
              placeholder="Describe general appearance, size, outer material, and general context."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>
        </div>
      </div>

      {/* Section 2: Location & Leaflet Map */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
        <div>
          <h2 className="text-base font-bold text-navy-900">Geographical Location</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Enter a building or landmark name and drop a pin on OpenStreetMap for spatial match scoring.
          </p>
        </div>

        <div>
          <label className="block text-xs font-semibold text-navy-800 mb-1">
            Location Name / Landmark *
          </label>
          <input
            type="text"
            required
            value={form.locationName}
            onChange={updateField('locationName')}
            placeholder="e.g. Main Library 2nd Floor Study Hall"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <LocationPickerMap
          latitude={form.latitude}
          longitude={form.longitude}
          onSelectLocation={handleSelectLocation}
          accentColor={isLost ? '#2563eb' : '#059669'}
        />
      </div>

      {/* Section 3: Private Photo Upload */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-card space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-navy-900">Item Photographs (Up to 3)</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Accepted formats: JPEG, PNG, WEBP up to 5 MB each. Stored in private GridFS storage for Gemini Vision analysis.
            </p>
          </div>
        </div>

        <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 hover:border-brand-500 bg-slate-50 hover:bg-brand-50/40 p-6 cursor-pointer transition-colors">
          <ImagePlus className="h-7 w-7 text-brand-600" />
          <span className="text-xs font-semibold text-navy-800 mt-2">
            Click to select photographs
          </span>
          <span className="text-[11px] text-slate-500 mt-0.5">
            {images.length} / 3 files selected
          </span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={handleImageChange}
            className="hidden"
          />
        </label>

        {images.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {images.map((img, idx) => (
              <div
                key={img.previewUrl}
                className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100"
              >
                <img
                  src={img.previewUrl}
                  alt={`Preview ${idx + 1}`}
                  className="h-36 w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  className="absolute top-2 right-2 p-1.5 rounded-lg bg-navy-950/80 text-white hover:bg-red-600 transition-colors"
                  aria-label="Remove image"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section 4: Confidential Verification Information */}
      <div className="bg-navy-950 text-white rounded-2xl border border-navy-800 p-6 shadow-card space-y-4">
        <div className="flex items-start gap-3">
          <div className="h-9 w-9 rounded-xl bg-brand-600/20 border border-brand-400/30 text-brand-300 flex items-center justify-center shrink-0">
            <Lock className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-bold">Confidential Ownership Verification Details</h2>
            <p className="text-xs text-navy-200 mt-0.5">
              Stored separately from public item records. Used strictly by our Ownership Verification Agent to verify true ownership.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-xl bg-amber-500/10 border border-amber-400/30 p-3 text-xs text-amber-200">
          <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
          <span>
            Security Notice: Never enter account passwords, PINs, or OTP codes as verification details. Use physical marks, contents inside a bag, custom engravings, or sticker details.
          </span>
        </div>

        <div>
          <label className="block text-xs font-semibold text-navy-100 mb-1">
            Private Verification Notes *
          </label>
          <textarea
            rows={3}
            required
            minLength={5}
            value={form.confidentialNotes}
            onChange={updateField('confidentialNotes')}
            placeholder="e.g. Small scratch near bottom-left hinge, red sticky note inside front pocket with initials A.J."
            className="w-full px-3.5 py-2.5 rounded-xl bg-navy-900 border border-navy-700 text-sm text-white placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-navy-100 mb-1">
            Unique Physical Identifier / Last 4 of Serial (Optional)
          </label>
          <input
            type="text"
            value={form.hiddenIdentifier}
            onChange={updateField('hiddenIdentifier')}
            placeholder="e.g. Engraved initials or last 4 serial characters"
            className="w-full px-3.5 py-2.5 rounded-xl bg-navy-900 border border-navy-700 text-sm text-white placeholder-navy-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm disabled:opacity-60 transition-colors"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitting
            ? 'Submitting report...'
            : isLost
              ? 'Submit Lost Item Report'
              : 'Submit Found Item Report'}
        </button>
      </div>
    </form>
  );
}
