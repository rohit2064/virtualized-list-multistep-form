import React, { createContext, useContext, useState, useEffect } from 'react'


const FormContext = createContext(null)
const STORAGE_KEY = 'multiStepFormData_v1'


export function FormProvider({ children }) {
const [data, setData] = useState(() => {
try {
const raw = localStorage.getItem(STORAGE_KEY)
return raw ? JSON.parse(raw) : { personal: {}, address: {}, other: {} }
} catch (e) {
console.error('Failed to load form data', e)
return { personal: {}, address: {}, other: {} }
}
})


useEffect(() => {
try {
localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
} catch (e) {
console.error('Failed to save form data', e)
}
}, [data])


const update = (section, patch) => setData((d) => ({ ...d, [section]: { ...d[section], ...patch } }))
const reset = () => {
setData({ personal: {}, address: {}, other: {} })
localStorage.removeItem(STORAGE_KEY)
}


return <FormContext.Provider value={{ data, update, reset }}>{children}</FormContext.Provider>
}


export function useForm() {
const ctx = useContext(FormContext)
if (!ctx) throw new Error('useForm must be used within FormProvider')
return ctx
}