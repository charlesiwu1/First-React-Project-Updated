import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";

function readStoredSignupName(uid) {
  if (!uid || typeof sessionStorage === "undefined") return "";
  try {
    return sessionStorage.getItem(`signupDisplayName:${uid}`)?.trim() ?? "";
  } catch {
    return "";
  }
}

const DEMO_PROJECT_DESCRIPTION =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

function MainPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(() => auth?.currentUser ?? null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState(false);
  const [newProjectTitle, setNewProjectTitle] = useState("");
  const [newProjectDescription, setNewProjectDescription] = useState("");
  const [projects, setProjects] = useState(() =>
    Array.from({ length: 4 }, (_, i) => ({
      id: `initial-${i}`,
      title: "Super Cool Project",
      description: DEMO_PROJECT_DESCRIPTION,
    }))
  );

  useEffect(() => {
    if (!auth) return;
    const unsub = onAuthStateChanged(auth, setUser);
    return () => unsub();
  }, []);

  const routeSignupName =
    typeof location.state?.signupDisplayName === "string"
      ? location.state.signupDisplayName.trim()
      : "";
  const storedSignupName = user?.uid ? readStoredSignupName(user.uid) : "";

  // Prefer route + sessionStorage right after signup; Firebase profile can lag one tick.
  const displayName =
    routeSignupName ||
    user?.displayName?.trim() ||
    storedSignupName ||
    user?.email?.split("@")[0] ||
    "there";

  useEffect(() => {
    const uid = user?.uid;
    const fromFirebase = user?.displayName?.trim();
    if (!uid || !fromFirebase) return;
    try {
      sessionStorage.removeItem(`signupDisplayName:${uid}`);
    } catch {
      /* ignore */
    }
  }, [user?.uid, user?.displayName]);

  const firstName = displayName.split(/\s+/)[0] || displayName;
  const handle =
    user?.email?.split("@")[0]?.replace(/[^a-zA-Z0-9_]/g, "") || "user";
  const normalizedSearchQuery = searchQuery.trim().toLowerCase();
  const visibleProjects = normalizedSearchQuery
    ? projects.filter((project) =>
        project.title.toLowerCase().includes(normalizedSearchQuery)
      )
    : projects;

  useEffect(() => {
    if (!isNewProjectModalOpen) return;
    function onKeyDown(e) {
      if (e.key === "Escape") setIsNewProjectModalOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isNewProjectModalOpen]);

  function closeNewProjectModal() {
    setIsNewProjectModalOpen(false);
    setNewProjectTitle("");
    setNewProjectDescription("");
  }

  function handleNewProjectSubmit(e) {
    e.preventDefault();
    const title = newProjectTitle.trim();
    const description = newProjectDescription.trim();
    if (!title) return;
    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `project-${Date.now()}`;
    setProjects((prev) => [...prev, { id, title, description }]);
    closeNewProjectModal();
  }

  async function handleLogout() {
    try {
      const uid = auth?.currentUser?.uid;
      if (uid) {
        try {
          sessionStorage.removeItem(`signupDisplayName:${uid}`);
        } catch {
          /* ignore */
        }
      }
      await signOut(auth);
      navigate("/login", { replace: true });
    } catch (error) {
      alert(error.message ?? "Could not log out.");
    }
  }

  return (
    <div className='main-page-container'>
      <div className='main-left-page-container'>
        <div className='sidebar-left-page-container-title'>
          <p>Dashboard</p>
        </div>
        <div className='sidebar-left-page-container-links'>
          <div className='sidebar-links-container-home'>
            <svg
              className='sidebar-links-home-icon'
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 24 24'
            >
              <title>home</title>
              <path d='M10,20V14H14V20H19V12H22L12,3L2,12H5V20H10Z' />
            </svg>
            <a className='sidebar-links'> Home </a>
          </div>
        </div>
        <div className='sidebar-left-page-container-second-links'>
          <div className='sidebar-links-container-task'>
            <svg
              className='sidebar-links-task-icon'
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 24 24'
            >
              <title>calendar-check</title>
              <path d='M19,19H5V8H19M19,3H18V1H16V3H8V1H6V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M16.53,11.06L15.47,10L10.59,14.88L8.47,12.76L7.41,13.82L10.59,17L16.53,11.06Z' />
            </svg>
            <p> Task </p>
          </div>

          <div className='sidebar-links-support'>
            <svg
              className='sidebar-links-support-icon'
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 24 24'
            >
              <title>account-supervisor-circle</title>
              <path d='M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M15.6,8.34C16.67,8.34 17.53,9.2 17.53,10.27C17.53,11.34 16.67,12.2 15.6,12.2A1.93,1.93 0 0,1 13.67,10.27C13.66,9.2 14.53,8.34 15.6,8.34M9.6,6.76C10.9,6.76 11.96,7.82 11.96,9.12C11.96,10.42 10.9,11.5 9.6,11.5C8.3,11.5 7.24,10.42 7.24,9.12C7.24,7.81 8.29,6.76 9.6,6.76M9.6,15.89V19.64C7.2,18.89 5.3,17.04 4.46,14.68C5.5,13.56 8.13,13 9.6,13C10.13,13 10.8,13.07 11.5,13.21C9.86,14.08 9.6,15.23 9.6,15.89M12,20C11.72,20 11.46,20 11.2,19.96V15.89C11.2,14.47 14.14,13.76 15.6,13.76C16.67,13.76 18.5,14.15 19.44,14.91C18.27,17.88 15.38,20 12,20Z' />
            </svg>
            <p>support</p>
          </div>

          <div className='sidebar-links-messages'>
            <svg
              className='sidebar-links-messages-icon'
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 24 24'
            >
              <title>message-text</title>
              <path d='M20,2H4A2,2 0 0,0 2,4V22L6,18H20A2,2 0 0,0 22,16V4A2,2 0 0,0 20,2M6,9H18V11H6M14,14H6V12H14M18,8H6V6H18' />
            </svg>
            <p> Messages </p>
          </div>

          <button
            type='button'
            className=' sidebar-logout-button'
            onClick={handleLogout}
          >
            logout
          </button>
        </div>
      </div>
      <div className='main-right-page-container'>
        <div className='main-right-page-container-search-input-container'>
          <input
            className='main-right-page-container-search-input'
            type='text'
            placeholder='Search by project title'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className='main-right-page-container-welcome-row'>
            <div className='main-right-page-container-search-input-container-text-container'>
              <p className='main-right-page-container-search-input-container-text-hi'>
                Hi, {firstName}!
              </p>
              <p className='main-right-page-container-search-input-container-text-name'>
                {displayName} <span>@{handle}</span>
              </p>
            </div>
            <button
              type='button'
              className='main-right-page-container-search-input-container-button'
              onClick={() => setIsNewProjectModalOpen(true)}
            >
              New
            </button>
          </div>
        </div>
        <div className='main-right-page-container-projects-container'>
          <h4>Your Projects</h4>
        </div>
        <div className='main-right-page-container-projects-container-projects-grid'>
          {visibleProjects.length ? (
            visibleProjects.map((project) => (
              <div key={project.id} className='projects-grid-cell1'>
                <h4 className='projects-grid-cell1-super-cool-project-title'>
                  {project.title}
                </h4>
                <p className='projects-grid-cell1-description'>
                  {project.description}
                </p>
                <p className='projects-grid-cell1-star-icon'>
                  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>
                    <title>star-outline</title>
                    <path d='M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z' />
                  </svg>
                </p>
              </div>
            ))
          ) : (
            <p className='projects-empty-message'>
              No projects found for "{searchQuery}".
            </p>
          )}
        </div>
      </div>

      {isNewProjectModalOpen ? (
        <div
          className='new-project-modal-backdrop'
          role='presentation'
          onClick={closeNewProjectModal}
        >
          <div
            className='new-project-modal'
            role='dialog'
            aria-modal='true'
            aria-labelledby='new-project-modal-title'
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id='new-project-modal-title' className='new-project-modal-title'>
              New project
            </h2>
            <form
              className='new-project-modal-form'
              onSubmit={handleNewProjectSubmit}
            >
              <label className='new-project-modal-label' htmlFor='new-project-title'>
                Title
              </label>
              <input
                id='new-project-title'
                className='new-project-modal-input'
                type='text'
                value={newProjectTitle}
                onChange={(e) => setNewProjectTitle(e.target.value)}
                placeholder='Project title'
                autoComplete='off'
                autoFocus
                required
              />
              <label
                className='new-project-modal-label'
                htmlFor='new-project-description'
              >
                Description
              </label>
              <textarea
                id='new-project-description'
                className='new-project-modal-textarea'
                value={newProjectDescription}
                onChange={(e) => setNewProjectDescription(e.target.value)}
                placeholder='What is this project about?'
                rows={4}
              />
              <div className='new-project-modal-actions'>
                <button
                  type='button'
                  className='new-project-modal-button new-project-modal-button-secondary'
                  onClick={closeNewProjectModal}
                >
                  Cancel
                </button>
                <button
                  type='submit'
                  className='new-project-modal-button new-project-modal-button-primary'
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default MainPage;
