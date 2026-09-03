import React from "react";
import ReactDOM from "react-dom/client";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";

import App from "./App";
import { api, startGoogleLogin } from "./services/api";

import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/Profile";
import AccountSettings from "./pages/AccountSettings";

import "./index.css";


// =====================================================
// COMMON PAGE WRAPPER
// =====================================================

function Page({ title, children }) {
  return (
    <div className="container">
      <div className="page-title">
        <h1>{title}</h1>
      </div>

      {children}
    </div>
  );
}


// =====================================================
// LOGIN PAGE
// =====================================================

function Login() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const result = await api.login({ email, password });
      if (!result?.token) throw new Error("Login failed.");
      localStorage.setItem("tripnest_token", result.token);
      localStorage.setItem("tripnest_user", JSON.stringify(result.user || {}));

      // Go to profile after successful login
      nav("/profile");

    } catch (err) {
      console.error(err);

      setError(
        "Invalid email or password. Please check your credentials."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">

      {/* Background */}
      <div className="auth-background"></div>

      <div className="auth-overlay"></div>


      <div className="auth-layout">

        {/* =================================================
            LEFT SIDE
        ================================================= */}

        <div className="auth-intro">

          <Link to="/" className="brand auth-brand">

            <span className="brand-mark">
              T
            </span>

            <span>
              TripNest
            </span>

          </Link>


          <span className="section-label">
            WELCOME BACK
          </span>


          <h1>
            Continue your
            <br />
            <span>journey.</span>
          </h1>


          <p>
            Sign in to manage your trips, itineraries,
            destinations and travel plans.
          </p>


          <div className="auth-benefits">

            <div>
              <span>01</span>
              <p>Manage your trips</p>
            </div>

            <div>
              <span>02</span>
              <p>Organize itineraries</p>
            </div>

            <div>
              <span>03</span>
              <p>Track travel budgets</p>
            </div>

          </div>

        </div>


        {/* =================================================
            LOGIN CARD
        ================================================= */}

        <form
          className="auth-card"
          onSubmit={submit}
        >

          <div className="auth-card-header">

            <span>
              TRIPNEST ACCOUNT
            </span>

            <h2>
              Sign in
            </h2>

            <p>
              Enter your details to continue.
            </p>

          </div>


          {/* EMAIL */}

          <div className="auth-field">

            <label>
              Email address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="you@example.com"
              required
            />

          </div>


          {/* PASSWORD */}

          <div className="auth-field">

            <label>
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="Enter your password"
              required
            />

          </div>


          {/* LOGIN BUTTON */}

          <button
            className="auth-submit"
            type="submit"
            disabled={loading}
          >

            {loading
              ? "Signing in..."
              : "Sign in"}

          </button>


          {/* ERROR */}

          {error && (
            <p className="auth-error">
              {error}
            </p>
          )}


          {/* DIVIDER */}

          <div className="auth-divider">
            <span>OR</span>
          </div>


          {/* GOOGLE */}

          <button
            type="button"
            className="auth-google"
            onClick={startGoogleLogin}
          >
            Continue with Google
          </button>


          {/* REGISTER LINK */}

          <p className="auth-switch">

            Don't have an account?

            <Link to="/register">
              Create one
            </Link>

          </p>


          {/* HOME */}

          <Link
            to="/"
            className="back-home"
          >
            Back to TripNest
          </Link>

        </form>

      </div>

    </div>
  );
}


// =====================================================
// REGISTER PAGE
// =====================================================

function Register() {

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState("");

  const [loading, setLoading] = React.useState(false);

  const nav = useNavigate();


  async function submit(e) {

    e.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);


    try {

      const result = await api.register({ name, email, password });
      if (result?.token) {
        localStorage.setItem("tripnest_token", result.token);
        localStorage.setItem("tripnest_user", JSON.stringify(result.user || {}));
        setSuccess("Account created successfully. Opening your profile...");
        setTimeout(() => nav("/profile"), 700);
      } else {
        setSuccess("Account created successfully. Redirecting to login...");
        setTimeout(() => nav("/login"), 1000);
      }


    } catch (err) {

      console.error(err);

      setError(
        err.message || "Registration failed."
      );


    } finally {

      setLoading(false);

    }
  }


  return (

    <div className="auth-page">

      {/* Background */}

      <div
        className="auth-background"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(3, 13, 25, 0.92),
              rgba(3, 13, 25, 0.48)
            ),
            url("https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=2200&q=90")
          `,
        }}
      />

      <div className="auth-overlay"></div>


      <div className="auth-layout">


        {/* =================================================
            LEFT SIDE
        ================================================= */}

        <div className="auth-intro">

          <Link
            to="/"
            className="brand auth-brand"
          >

            <span className="brand-mark">
              T
            </span>

            <span>
              TripNest
            </span>

          </Link>


          <span className="section-label">
            START YOUR JOURNEY
          </span>


          <h1>

            Plan the trip

            <br />

            <span>
              you'll remember.
            </span>

          </h1>


          <p>

            Create your TripNest account and bring your
            destinations, itineraries and travel plans together.

          </p>


          <div className="auth-benefits">

            <div>
              <span>01</span>
              <p>Discover beautiful destinations</p>
            </div>

            <div>
              <span>02</span>
              <p>Create organized itineraries</p>
            </div>

            <div>
              <span>03</span>
              <p>Travel with your group</p>
            </div>

          </div>

        </div>


        {/* =================================================
            REGISTER CARD
        ================================================= */}

        <form
          className="auth-card"
          onSubmit={submit}
        >

          <div className="auth-card-header">

            <span>
              CREATE ACCOUNT
            </span>

            <h2>
              Join TripNest
            </h2>

            <p>
              Create your account to start planning.
            </p>

          </div>


          {/* NAME */}

          <div className="auth-field">

            <label>
              Full name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              placeholder="Your full name"
              required
            />

          </div>


          {/* EMAIL */}

          <div className="auth-field">

            <label>
              Email address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="you@example.com"
              required
            />

          </div>


          {/* PASSWORD */}

          <div className="auth-field">

            <label>
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="Create a password"
              minLength="6"
              required
            />

          </div>


          {/* REGISTER */}

          <button
            className="auth-submit"
            type="submit"
            disabled={loading}
          >

            {loading
              ? "Creating account..."
              : "Create account"}

          </button>


          {/* SUCCESS */}

          {success && (

            <p className="auth-success">
              {success}
            </p>

          )}


          {/* ERROR */}

          {error && (

            <p className="auth-error">
              {error}
            </p>

          )}


          {/* DIVIDER */}

          <div className="auth-divider">

            <span>
              OR
            </span>

          </div>


          {/* GOOGLE */}

          <button
            type="button"
            className="auth-google"
            onClick={startGoogleLogin}
          >
            Continue with Google
          </button>


          {/* LOGIN */}

          <p className="auth-switch">

            Already have an account?

            <Link to="/login">
              Sign in
            </Link>

          </p>


          {/* HOME */}

          <Link
            to="/"
            className="back-home"
          >
            Back to TripNest
          </Link>

        </form>

      </div>

    </div>
  );
}


// =====================================================
// TRIPS PAGE
// =====================================================

function Trips() {

  const [trips, setTrips] = React.useState([]);
  const [error, setError] = React.useState("");

  React.useEffect(() => {

    api.getTrips()

      .then((data) => {

        setTrips(
          Array.isArray(data)
            ? data
            : []
        );

      })

      .catch((err) => {

        console.error(err);

        setError(
          "Unable to load trips from the backend."
        );

      });

  }, []);


  const data = trips.length
    ? trips
    : [
      {
        id: 1,
        title: "Your first adventure",
        description:
          "Connect the backend to start creating and managing trips.",
        status: "READY",
      },
    ];


  return (

    <Page title="My Trips">

      {error && (
        <p className="error">
          {error}
        </p>
      )}


      <div className="grid">

        {data.map((trip) => (

          <article
            className="card"
            key={trip.id}
          >

            <h3>
              {trip.title || "Untitled Trip"}
            </h3>


            <p className="muted">

              {trip.description ||
                "No description available."}

            </p>


            <p>

              <strong>
                Status:
              </strong>{" "}

              {trip.status ||
                "PLANNING"}

            </p>

          </article>

        ))}

      </div>

    </Page>
  );
}


// =====================================================
// DESTINATIONS PAGE
// =====================================================

function Destinations() {

  const [items, setItems] = React.useState([]);

  const [error, setError] = React.useState("");


  React.useEffect(() => {

    api.getDestinations()

      .then((data) => {

        setItems(
          Array.isArray(data)
            ? data
            : []
        );

      })

      .catch((err) => {

        console.error(err);

        setError(
          "Unable to load destinations from the backend."
        );

      });

  }, []);


  const data = items.length
    ? items
    : [
      {
        id: 1,
        name: "Goa",
        country: "India",
        description:
          "Beaches, sunsets and unforgettable coastal experiences.",
      },

      {
        id: 2,
        name: "Manali",
        country: "India",
        description:
          "Snow-covered mountains and peaceful escapes.",
      },

      {
        id: 3,
        name: "Kerala",
        country: "India",
        description:
          "Backwaters, lush landscapes and relaxing journeys.",
      },

      {
        id: 4,
        name: "Jaipur",
        country: "India",
        description:
          "Royal architecture, heritage and vibrant culture.",
      },

      {
        id: 5,
        name: "Ladakh",
        country: "India",
        description:
          "High mountains and breathtaking landscapes.",
      },

      {
        id: 6,
        name: "Munnar",
        country: "India",
        description:
          "Tea gardens, misty hills and beautiful valleys.",
      },
    ];


  return (

    <Page title="Destinations">

      {error && (

        <p className="error">
          {error}
        </p>

      )}


      <div className="grid">

        {data.map((destination, index) => (

          <article
            className="card"
            key={destination.id || index}
          >

            <h3>
              {destination.name}
            </h3>


            <p>
              {destination.country}
            </p>


            <p className="muted">

              {destination.description ||
                "Discover this destination with TripNest."}

            </p>

          </article>

        ))}

      </div>

    </Page>
  );
}


// =====================================================
// GOOGLE OAUTH SUCCESS
// =====================================================
function OAuthSuccess() {
  const nav = useNavigate();
  React.useEffect(() => {
    const token = new URLSearchParams(window.location.search).get("token");
    if (token) { localStorage.setItem("tripnest_token", token); nav("/profile", { replace: true }); }
    else nav("/login?oauth=failed", { replace: true });
  }, [nav]);
  return <div className="container"><div className="card"><h2>Signing you in...</h2><p>Please wait while TripNest completes Google authentication.</p></div></div>;
}


// =====================================================
// 404 PAGE
// =====================================================

function NotFound() {

  return (

    <Page title="Page not found">

      <div className="card">

        <p className="muted">

          The page you are looking for
          does not exist.

        </p>


        <Link
          className="btn"
          to="/"
        >
          Back to TripNest
        </Link>

      </div>

    </Page>
  );
}


// =====================================================
// APPLICATION ROUTES
// =====================================================

ReactDOM.createRoot(
  document.getElementById("root")
).render(

  <React.StrictMode>

    <BrowserRouter>

      <Routes>


        {/* =============================================
            LANDING PAGE
        ============================================= */}

        <Route
          path="/"
          element={<App />}
        />


        {/* =============================================
            LOGIN
        ============================================= */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* =============================================
            REGISTER
        ============================================= */}

        <Route
          path="/register"
          element={<Register />}
        />


        {/* =============================================
            PROTECTED TRIPS
        ============================================= */}

        <Route
          path="/trips"
          element={
            <ProtectedRoute>
              <Trips />
            </ProtectedRoute>
          }
        />


        {/* =============================================
            DESTINATIONS
        ============================================= */}

        <Route
          path="/destinations"
          element={<Destinations />}
        />


        {/* =============================================
            PROTECTED PROFILE
        ============================================= */}

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />


        {/* =============================================
            PROTECTED SETTINGS
        ============================================= */}

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <AccountSettings />
            </ProtectedRoute>
          }
        />


        <Route path="/oauth-success" element={<OAuthSuccess />} />

        {/* =============================================
            404
        ============================================= */}

        <Route
          path="*"
          element={<NotFound />}
        />


      </Routes>

    </BrowserRouter>

  </React.StrictMode>
);