import { useState, useEffect } from "react";
import { getGuest } from "../api/guests";

export default function GuestDetails({ guestId, setGuestId }) {
  const [guest, setGuest] = useState(null);

  useEffect(() => {
    const syncGuest = async () => {
      const data = await getGuest(guestId);
      setGuest(data);
    };
    syncGuest();
  }, [guestId]);

  return (
    <article>
      <h1>{guest.name}</h1>
      <p>{guest.email}</p>
      <p>{guest.phone}</p>
      <p>{guest.job}</p>
      <p>{guest.bio}</p>
      <button onClick={() => setGuestId(null)}>Back</button>
    </article>
  );
}
