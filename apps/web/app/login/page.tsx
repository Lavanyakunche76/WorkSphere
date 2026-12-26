"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
export default function Login(){
 const [email,setEmail]=useState("owner@acme.demo"),[password,setPassword]=useState("worksphere-demo"),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 const router=useRouter();
 async function submit(e:React.FormEvent){e.preventDefault();setError("");setBusy(true);try{const r=await fetch(`${API}/api/v1/auth/login`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({email,password})});const d=await r.json();if(!r.ok)throw new Error(d.error?.message||"Sign in failed");localStorage.setItem("ws_token",d.token);localStorage.setItem("ws_user",JSON.stringify(d.user));router.push("/dashboard");}catch(err){setError(err instanceof Error?err.message:"Unable to sign in");}finally{setBusy(false);}}
 return <main className="login card"><div className="brand" style={{color:"#172033"}}>Work<span>Sphere</span></div><h1>Welcome back</h1><p className="muted">Sign in to your workspace.</p><form onSubmit={submit}><label className="field">Email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></label><label className="field">Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={6}/></label>{error&&<p className="error" role="alert">{error}</p>}<button className="btn" disabled={busy}>{busy?"Signing in…":"Sign in"}</button></form><hr/><p className="small muted">Demo password: worksphere-demo</p><p className="small muted">Admin: admin@worksphere.demo · Owner: owner@acme.demo · Manager: manager@acme.demo · Member: member@acme.demo</p></main>
}
