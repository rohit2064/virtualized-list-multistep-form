import React from 'react'
import { useForm } from './FormContext'
import { useNavigate } from 'react-router-dom'


export default function Review() {
const { data, reset } = useForm()
const nav = useNavigate()


const onSubmit = () => {
// simulate submission
alert('Form submitted! See console for data.')
console.log('Submitted data:', data)
reset()
nav('/')
}


return (
<div className="form-card">
<h3>Review</h3>
<section>
<h4>Personal</h4>
<pre>{JSON.stringify(data.personal, null, 2)}</pre>
</section>
<section>
<h4>Address</h4>
<pre>{JSON.stringify(data.address, null, 2)}</pre>
</section>
<section>
<h4>Other</h4>
<pre>{JSON.stringify(data.other, null, 2)}</pre>
</section>


<div className="form-actions">
<button onClick={() => nav('/form/step/3')}>← Back</button>
<button onClick={onSubmit}>Submit</button>
</div>
</div>
)
}