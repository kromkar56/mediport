import { useState } from 'react';
import { useAddressStore } from '../store/useAddressStore';

export default function Addresses(){
  const addresses = useAddressStore(s=>s.addresses);
  const addAddress = useAddressStore(s=>s.addAddress);
  const removeAddress = useAddressStore(s=>s.removeAddress);
  const [form, setForm] = useState({ id: null, label: '', line1: '', city: '' });

  const submit = ()=>{
    if(!form.label || !form.line1) return alert('Fill required');
    const id = form.id ?? Date.now();
    if(form.id){
      // update
    } else addAddress({ ...form, id });
    setForm({ id:null, label:'', line1:'', city:'' });
  };

  return (
    <div className="card mb-3">
      <div className="card-header">Saved Addresses</div>
      <div className="card-body">
        {addresses.length === 0 ? <div className="text-muted">No saved addresses</div> : (
          addresses.map(a => (
            <div key={a.id} className="d-flex justify-content-between mb-2 border rounded p-2">
              <div>
                <strong>{a.label}</strong>
                <div className="small">{a.line1} • {a.city}</div>
              </div>
              <div>
                <button className="btn btn-sm btn-outline-danger" onClick={()=>removeAddress(a.id)}>Delete</button>
              </div>
            </div>
          ))
        )}

        <hr />
        <h6>Add Address</h6>
        <input className="form-control mb-2" placeholder="Label (Home)" value={form.label} onChange={e=>setForm({...form,label:e.target.value})} />
        <input className="form-control mb-2" placeholder="Address line" value={form.line1} onChange={e=>setForm({...form,line1:e.target.value})} />
        <input className="form-control mb-2" placeholder="City" value={form.city} onChange={e=>setForm({...form,city:e.target.value})} />
        <button className="btn btn-primary w-100" onClick={submit}>Save Address</button>
      </div>
    </div>
  );
}
