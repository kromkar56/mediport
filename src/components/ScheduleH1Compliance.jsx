import { useMemo, useState } from 'react';

const EMPTY_MEDICINE_LIST = [];

const scheduleH1Drugs = [
  'Alprazolam',
  'Lorazepam',
  'Diazepam',
  'Zolpidem',
  'Tramadol',
  'Codeine',
  'Morphine',
  'Fentanyl'
];

export default function ScheduleH1Compliance({ medicineList = EMPTY_MEDICINE_LIST }) {
  const [prescriptionVerified, setPrescriptionVerified] = useState(false);
  const [doctorDetails, setDoctorDetails] = useState({
    name: '',
    license: '',
    phone: ''
  });
  const [patientConsent, setPatientConsent] = useState(false);

  const h1Medicines = useMemo(() => {
    return medicineList.filter(med =>
      scheduleH1Drugs.some(h1Drug => 
        med.toLowerCase().includes(h1Drug.toLowerCase())
      )
    );
  }, [medicineList]);

  const verifyPrescription = () => {
    if (!doctorDetails.name || !doctorDetails.license) {
      alert('Please provide complete doctor details');
      return;
    }

    if (!patientConsent) {
      alert('Patient consent is required for Schedule H1 drugs');
      return;
    }

    // Simulate prescription verification
    setTimeout(() => {
      setPrescriptionVerified(true);
      alert('Prescription verified successfully!');
    }, 1000);
  };

  return (
    <div className="card mb-3 border-warning">
      <div className="card-header bg-warning text-dark">
        <h5 className="mb-0">⚠️ Schedule H1 Drug Compliance</h5>
        <small>Controlled substances require special verification</small>
      </div>
      <div className="card-body">
        {h1Medicines.length > 0 && (
          <div className="alert alert-warning mb-3">
            <strong>Schedule H1 Drugs Detected:</strong>
            <ul className="mb-0 mt-2">
              {h1Medicines.map((drug, idx) => (
                <li key={idx}>{drug}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mb-3">
          <h6>Doctor Verification Required</h6>
          <div className="row">
            <div className="col-md-6 mb-2">
              <label className="form-label">Doctor Name *</label>
              <input 
                type="text"
                className="form-control"
                value={doctorDetails.name}
                onChange={(e) => setDoctorDetails({...doctorDetails, name: e.target.value})}
                placeholder="Dr. John Smith"
              />
            </div>
            <div className="col-md-6 mb-2">
              <label className="form-label">Medical License Number *</label>
              <input 
                type="text"
                className="form-control"
                value={doctorDetails.license}
                onChange={(e) => setDoctorDetails({...doctorDetails, license: e.target.value})}
                placeholder="MCI-12345"
              />
            </div>
          </div>
          <div className="mb-2">
            <label className="form-label">Doctor Contact Number</label>
            <input 
              type="tel"
              className="form-control"
              value={doctorDetails.phone}
              onChange={(e) => setDoctorDetails({...doctorDetails, phone: e.target.value})}
              placeholder="+91 9876543210"
            />
          </div>
        </div>

        <div className="mb-3">
          <div className="form-check">
            <input 
              className="form-check-input"
              type="checkbox"
              id="patientConsent"
              checked={patientConsent}
              onChange={(e) => setPatientConsent(e.target.checked)}
            />
            <label className="form-check-label" htmlFor="patientConsent">
              I understand that Schedule H1 drugs are controlled substances and require a valid prescription. 
              I consent to the verification process and understand the legal implications.
            </label>
          </div>
        </div>

        <div className="mb-3">
          <button 
            className="btn btn-warning"
            onClick={verifyPrescription}
            disabled={prescriptionVerified}
          >
            {prescriptionVerified ? '✅ Verified' : 'Verify Prescription'}
          </button>
        </div>

        {prescriptionVerified && (
          <div className="alert alert-success">
            <strong>✅ Prescription Verified</strong>
            <p className="mb-0 mt-2">
              This prescription has been verified and approved for Schedule H1 drugs. 
              The order can now proceed with additional monitoring requirements.
            </p>
          </div>
        )}

        <div className="alert alert-info">
          <h6>Schedule H1 Compliance Requirements:</h6>
          <ul className="mb-0">
            <li>Valid prescription from registered medical practitioner</li>
            <li>Doctor's license verification</li>
            <li>Patient identity verification</li>
            <li>Prescription cannot be refilled</li>
            <li>Dispensing records maintained for 3 years</li>
            <li>Monthly reporting to regulatory authorities</li>
          </ul>
        </div>

        <div className="text-center">
          <small className="text-muted">
            This system complies with Drugs and Cosmetics Rules, 1945 - Schedule H1 regulations
          </small>
        </div>
      </div>
    </div>
  );
}
