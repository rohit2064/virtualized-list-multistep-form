import React from 'react'
import { useForm } from './FormContext'
import { useNavigate } from 'react-router-dom'


export default function Step3() {
const { data, update } = useForm()
const nav = useNavigate()
const onChange = (e) => update('other', { [e.target.name]: e.target.value })


return (
<div className="form-card">
<h3>Step 3 — Other</h3>
<label>
Phone
<input name="phone" value={data.other.phone || ''} onChange={onChange} />
</label>
<label>
Notes
<textarea name="notes" value={data.other.notes || ''} onChange={onChange} />
</label>


<div className="form-actions">
<button onClick={() => nav('/form/step/2')}>← Back</button>
<button onClick={() => nav('/form/review')}>Review →</button>
</div>
</div>
)
}