import React from "react";
import { api } from "../services/api";

export default function Profile() {
  const [profile, setProfile] = React.useState(null);
  const [favorites, setFavorites] = React.useState([]);
  const [error, setError] = React.useState("");
  React.useEffect(() => { Promise.all([api.getProfile(), api.getFavorites()]).then(([p,f])=>{setProfile(p);setFavorites(f||[])}).catch(e=>setError(e.message)); }, []);
  if (error) return <div className="container"><div className="card"><p className="error">{error}</p></div></div>;
  if (!profile) return <div className="container"><div className="card"><p>Loading profile...</p></div></div>;
  return <div className="container"><div className="page-title"><h1>My Profile</h1></div><div className="card">
    <h3>Profile Information</h3><p><strong>Name:</strong> {profile.name}</p><p><strong>Email:</strong> {profile.email}</p><p><strong>Phone:</strong> {profile.phone || "Not added"}</p><p><strong>Bio:</strong> {profile.bio || "Not added"}</p>
    <h3>Travel Preferences</h3><p>{profile.travelPreferences || "Add your travel preferences in Account Settings."}</p>
    <h3>Favorite Destinations</h3>{favorites.length ? <ul>{favorites.map(d=><li key={d.id}>{d.name}, {d.country}</li>)}</ul> : <p>No favorites yet.</p>}
  </div></div>;
}
