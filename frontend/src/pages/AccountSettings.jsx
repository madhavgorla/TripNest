import React from "react";
import { api } from "../services/api";
export default function AccountSettings() {
  const [form,setForm]=React.useState({name:"",email:"",phone:"",bio:"",travelPreferences:"",accountSettings:"{}"}); const [message,setMessage]=React.useState(""); const [error,setError]=React.useState("");
  React.useEffect(()=>{api.getProfile().then(p=>setForm(p)).catch(e=>setError(e.message));},[]);
  const change=e=>setForm({...form,[e.target.name]:e.target.value});
  async function save(e){e.preventDefault();setMessage("");setError("");try{await api.updateProfile(form);setMessage("Account settings saved successfully!")}catch(e){setError(e.message)}}
  return <div className="container"><div className="page-title"><h1>Account Settings</h1></div><form className="form" onSubmit={save}>
    {[["name","Full Name"],["email","Email"],["phone","Phone"],["bio","Bio"],["travelPreferences","Travel Preferences"]].map(([name,label])=><div className="field" key={name}><label>{label}</label><input name={name} value={form[name]||""} onChange={change} type={name==="email"?"email":"text"}/></div>)}
    <button className="btn" type="submit">Save Changes</button>{message&&<p className="success">{message}</p>}{error&&<p className="error">{error}</p>}
  </form></div>;
}
