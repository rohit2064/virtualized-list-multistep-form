import React from 'react'
import { useForm } from './FormContext'
import { useNavigate } from 'react-router-dom'


export default function Step2() {
const { data, update } = useForm()
const nav = useNavigate()
const onChange = (e) => update('address', { [e.target.name]: e.target.value })


return (
<div className="form-card">
<h3>Step 2 — Address</h3>
<label>
Street
<input name="street" value={data.address.street || ''} onChange={onChange} />
</label>
<label>
City
<input name="city" value={data.address.city || ''} onChange={onChange} />
</label>
<label>
ZIP / Postal Code
<input name="zip" value={data.address.zip || ''} onChange={onChange} />
</label>


<div className="form-actions">
<button onClick={() => nav('/form/step/1')}>← Back</button>
<button onClick={() => nav('/form/step/3')}>Next →</button>
</div>
</div>
)
}