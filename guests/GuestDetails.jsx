import { useState, useEffect } from "react";
import { getGuest } from "../api/guests";

export default function GuestDetails(id) {
  const [guest, setGuest] = useState(null);

  useEffect(() => {
    const syncGuest = async () => {
      const data = await getGuest(id);
      setGuest(data);
    };
    syncGuest();
  }, [guestId]);

  return (
    <article>
      <h1>//guest name</h1>
      <p>
        //email
        <br /> phone
        <br /> bio
        <br /> job
      </p>
      <button>Back</button>
    </article>
  );
}
