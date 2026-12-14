import { useEffect, useState } from 'react';

export default function TypingEffect({ roles = [], speed = 75, pauseMs = 1600 }) {
  const safeRoles =
    roles.length > 0
      ? roles
      : ['Full Stack Developer', 'Networking Enthusiast', 'CSE Student'];

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = safeRoles[roleIndex % safeRoles.length];
    let timeout;

    if (!deleting && displayed.length < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayed(currentRole.slice(0, displayed.length + 1));
      }, speed);
    } else if (!deleting && displayed.length === currentRole.length) {
      timeout = setTimeout(() => setDeleting(true), pauseMs);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(currentRole.slice(0, displayed.length - 1));
      }, speed / 2);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % safeRoles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex, safeRoles, speed, pauseMs]);

  return (
    <span className="inline-flex items-center font-mono text-cyan-300">
      <span>{displayed}</span>
      <span className="ml-1 inline-block w-[2px] h-5 bg-cyan-400 animate-pulse" aria-hidden="true" />
    </span>
  );
}
