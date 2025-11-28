import React from 'react'
import { useForm } from './FormContext'
import { useNavigate } from 'react-router-dom'


export default function Step1() {
const { data, update } = useForm()
const nav = useNavigate()


const onChange = (e) => update('personal', { [e.target.name]: e.target.value })


return (
<div className="form-card">
<h3>Step 1 — Personal Info</h3>
<label>
First name
<input name="firstName" value={data.personal.firstName || ''} onChange={onChange} />
</label>
<label>
Last name
<input name="lastName" value={data.personal.lastName || ''} onChange={onChange} />
</label>
<label>
Email
<input name="email" value={data.personal.email || ''} onChange={onChange} />
</label>


<div className="form-actions">
<button onClick={() => nav('/form/step/2')}>Next →</button>
</div>
</div>
)
}