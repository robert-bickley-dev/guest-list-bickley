import { useState, useEffect } from "react";
import { getGuests } from "../api/guests";

export default function GuestList() {
  const [guest, setGuest] = useState(null);

  useEffect(() => {
    const syncGuests = async () => {
      const data = await getGuest(id);
      setGuest(data);
    };
    syncGuest();
  }, [guestId]);

  return (
    <>
      <h1>Guest List</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>guest name</td>
            <td>guest email</td>
            <td>guest phone</td>
          </tr>
        </tbody>
      </table>
      <p>Select a guest to see more details</p>
    </>
  );
}
